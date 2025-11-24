export default function ConfirmLogoutModal({ onConfirm, onCancel }) {
    return (
        <div className="modal-overlay">
            <div className="modal-box">
                <h3>Log out?</h3>
                <p>Are you sure you want to log out of Chatly?</p>

                <div className="modal-buttons">
                    <button className="cancel-btn" onClick={onCancel}>Cancel</button>
                    <button className="confirm-btn" onClick={onConfirm}>Logout</button>
                </div>
            </div>
        </div>
    );
}
