import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Register = () => {
    const navigate = useNavigate();

    const [form, setForm] = useState({  // POST username, email, password to the backend.
        username: "",
        email: "",
        password: "",
    });
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("/api/auth/register", form, {
                withCredentials: true,
            });
            navigate("/login"); // Redirect to login after successful registration
        } catch (err) {
            setError("Registration failed. Please try again.");
            console.error(err);
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-xl">
            <h2 className="text-2xl font-bold mb-4">Register</h2>
            {error && <p className="text-red-500 mb-4">{error}</p>}
            
            {/* Autofill prevention */}
            <form className="space-y-4" autoComplete="off">
                {/* Hidden dummy inputs to trick password managers */}
                <input type="text" name="fakeusernameremembered" autoComplete="off" style={{ display: "none" }} />
                <input type="password" name="fakepasswordremembered" autoComplete="new-password" style={{ display: "none" }} />

                <div>
                    <input
                        type="text"
                        name="register-username"
                        placeholder="Username"
                        value={form.username}
                        onChange={(e) => setForm({ ...form, username: e.target.value })}
                        className="w-full p-2 border rounded"
                        required
                        autoComplete="new-username"
                    />
                </div>
                <div>
                    <input
                        type="email"
                        name="register-email"
                        placeholder="Email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full p-2 border rounded"
                        required
                        autoComplete="new-email"
                    />
                </div>
                <div>
                    <input
                        type="password"
                        name="register-password"
                        placeholder="Password"
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                        className="w-full p-2 border rounded"
                        required
                        autoComplete="new-password"
                    />
                </div>
                <button
                    onClick={handleSubmit}
                    className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
                >
                    Register
                </button>
            </form>
        </div>
    );
};

export default Register;
