export function isLoggedIn() {
    return !!localStorage.getItem("chatlyToken");
}
