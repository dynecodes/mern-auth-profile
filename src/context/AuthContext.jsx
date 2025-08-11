import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [auth, setAuth] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const res = await axios.get("/api/auth/refresh", {
                    withCredentials: true,
                });

                setAuth({
                    accessToken: res.data.accessToken,
                    user: res.data.user, // store the whole user object
                });
            } catch (error) {
                setAuth(null);
            } finally {
                setLoading(false);
            }
        };
        checkAuth();
    }, []);

    
// const fetchUser = async () => {
//         try {
//         // include access token if available
//         const headers = auth?.accessToken
//             ? { Authorization: `Bearer ${auth.accessToken}` }
//             : {};
//         const res = await axios.get("/api/users/me", {
//             headers,
//             withCredentials: true,
//         });
//         setAuth(prev => ({ ...(prev || {}), user: res.data }));
//         return res.data;
//         } catch (err) {
//         console.error("fetchUser error", err);
//         throw err;
//         }
//     };


const fetchUser = async () => {
    try {
        const res = await axios.get("/api/users/me", {
        headers: {
            Authorization: `Bearer ${auth?.accessToken}`,
        },
        withCredentials: true,
        });
        setAuth((prev) => ({
        ...prev,
        user: res.data,
        }));
    } catch (err) {
        console.error("Error fetching user", err);
    }
};

// // updateUser now only updates local context state (no network request)
// const updateUser = (updatedUser) => {
//         setAuth(prev => ({ ...(prev || {}), username: updatedUser }));
//         return updatedUser;
//     };
const updateUser = (updatedUser) => {
    setAuth((prev) => ({
        ...prev,
        user: updatedUser, // ✅ store updated user object in auth.user
    }));
    return updatedUser;
};
    return (
        <AuthContext.Provider value={{ auth, setAuth, updateUser, fetchUser, loading }}>
        {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);


//     const fetchUser = async () => {
//     try {
//         const res = await axios.get("/api/users/me", { withCredentials: true });
//         setAuth({ ...auth, user: res.data });
//     } catch (err) {
//         console.error(err);
//     }
//     };

//     const updateUser = async (updatedUser) => {
//     try {
//         const res = await axios.put("/api/users/updateprofile", updatedUser, { withCredentials: true });
//         setAuth({ ...auth, user: res.data }); // Update context immediately
//         return res.data;
//     } catch (err) {
//         console.error(err);
//     }
// };


//     return (
//         <AuthContext.Provider value={{ auth, setAuth, updateUser, fetchUser, loading }}>
//             {children}
//         </AuthContext.Provider>
//     );
// };

// // ✅ Custom hook must be exported separately
// export const useAuth = () => {
//     return useContext(AuthContext);
// };