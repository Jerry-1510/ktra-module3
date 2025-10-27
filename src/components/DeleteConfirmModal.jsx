import React from 'react';
import PropTypes from 'prop-types';

const DeleteConfirmModal = ({ 
  show, 
  onClose, 
  onConfirm, 
  title, 
  itemName 
}) => {
  return (
    <>
      <div
        className={`modal fade ${show ? "show" : ""}`}
        id="deleteModal"
        tabIndex="-1"
        role="dialog"
        style={{ display: show ? "block" : "none" }}
        aria-labelledby="deleteModalLabel"
        aria-hidden={!show}
      >
        <div className="modal-dialog" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="deleteModalLabel">
                {title || "Xác nhận xóa"}
              </h5>
              <button
                type="button"
                className="btn-close"
                onClick={onClose}
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              {itemName && (
                <p>
                  Bạn có chắc chắn muốn xóa {itemName} không?
                </p>
              )}
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
              >
                Hủy
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={onConfirm}
              >
                Xác nhận
              </button>
            </div>
          </div>
        </div>
      </div>
      {show && <div className="modal-backdrop fade show"></div>}
    </>
  );
};

DeleteConfirmModal.propTypes = {
  show: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
  title: PropTypes.string,
  itemName: PropTypes.string
};

export default DeleteConfirmModal;