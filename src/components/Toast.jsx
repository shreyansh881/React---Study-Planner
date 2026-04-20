import { toast } from 'react-toastify';
import { FiCheckCircle, FiAlertCircle, FiInfo, FiX } from 'react-icons/fi';

export const showToast = {
  success: (message) => {
    toast.success(message, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      icon: <FiCheckCircle className="text-lg" />,
    });
  },
  
  error: (message) => {
    toast.error(message, {
      position: "top-right",
      autoClose: 4000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      icon: <FiAlertCircle className="text-lg" />,
    });
  },
  
  info: (message) => {
    toast.info(message, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      icon: <FiInfo className="text-lg" />,
    });
  },

  loading: (message) => {
    return toast.loading(message, {
      position: "top-right",
    });
  },

  update: (toastId, options) => {
    toast.update(toastId, options);
  },

  dismiss: (toastId) => {
    toast.dismiss(toastId);
  },
};
