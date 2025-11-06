import '../assets/all css/Navbar.css'

function Login() {
    return (
        <div class="d-flex justify-content-center align-items-center  bg-white">
            <div class="login-wrapper">
                <h1 class="login-heading">Login <span class="align-middle">—</span></h1>
                <form>
                    <div class="mb-3 form">
                        <input
                            type="email"
                            class="form-control"
                            placeholder="Email"
                            required
                        />
                    </div>
                    <div class="mb-3">
                        <input
                            type="password"
                            class="form-control"
                            placeholder="Password"
                            required
                        />
                    </div>
                    <div class="login-links mb-3">
                        <a href="#" class="text-decoration-none">Forgot your password?</a>
                        <a href="#" class="text-decoration-none">Create account</a>
                    </div>
                    <button type="submit" class="login-button">
                        Sign In
                    </button>
                </form>
            </div>
        </div>

    );
}

export default Login;
