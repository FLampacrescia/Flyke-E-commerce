import { createContext, useContext, useEffect, useState } from "react";
import api from "../utils/axiosInstance";
import config from "../config/env.config";
import { useUser } from "./UserContext";

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
    const { token } = useUser();
    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(false);

    // Cargar wishlist solo si hay token
    useEffect(() => {
        const fetchWishlist = async () => {
            if (!token) {
                setWishlist([]);
                setLoading(false);
                return;
            }
            try {
                setLoading(true);
                const res = await api.get(`${config.API_URL}/wishlist`);
                setWishlist(res.data.wishlist);
            } catch (error) {
                console.error("Error al obtener wishlist:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchWishlist();
    }, [token]);

    // Agregar o quitar productos
    const addToWishlist = async (productId) => {
        if (!token) return false;
        try {
            const res = await api.post(`${config.API_URL}/wishlist/${productId}`);
            setWishlist(res.data.wishlist);
            return true;
        } catch (error) {
            console.error("Error al agregar a wishlist:", error);
            return false;
        }
    };

    const removeFromWishlist = async (productId) => {
        if (!token) return false;
        try {
            const res = await api.delete(`${config.API_URL}/wishlist/${productId}`);
            setWishlist(res.data.wishlist);
            return true;
        } catch (error) {
            console.error("Error al eliminar de wishlist:", error);
            return false;
        }
    };

    return (
        <WishlistContext.Provider
            value={{ wishlist, loading, addToWishlist, removeFromWishlist }}
        >
            {children}
        </WishlistContext.Provider>
    );
}

export function useWishlist() {
    return useContext(WishlistContext);
}
