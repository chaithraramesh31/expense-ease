import { useEffect, useRef } from "react";
import { Trash2 } from "lucide-react";

const DeleteConfirmModal = ({
  transaction,
  onCancel,
  onConfirm,
}) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog.open) {
      dialog.showModal();
    }

    return () => {
      dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="delete-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onCancel();
      }}
      className="fixed inset-0 m-auto w-[92%] max-w-md rounded-xl bg-white p-6 shadow-xl backdrop:bg-black/40"
    >
      <div className="w-12 h-12 flex items-center justify-center rounded-full bg-red-50 text-red-600 mb-4">
        <Trash2 size={24} />
      </div>

      <h2
        id="delete-modal-title"
        className="text-xl font-semibold text-slate-800 mb-3"
      >
        Delete Transaction?
      </h2>

      <p className="text-sm text-slate-500 mb-6">
        Are you sure you want to delete{" "}
        <strong>{transaction.title}</strong>?
        This action cannot be undone.
      </p>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 py-2.5 border border-slate-300 rounded-lg text-slate-600 hover:bg-slate-50"
        >
          Cancel
        </button>

        <button
          type="button"
          onClick={onConfirm}
          className="flex-1 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700"
        >
          Delete
        </button>
      </div>
    </dialog>
  );
};

export default DeleteConfirmModal;