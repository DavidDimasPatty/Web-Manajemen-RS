import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

const MySwal = withReactContent(Swal);

export const Toast = MySwal.mixin({
  toast: true,
  position: 'top-end',
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true,
  didOpen: (toast: HTMLElement) => {
    toast.addEventListener('mouseenter', Swal.stopTimer)
    toast.addEventListener('mouseleave', Swal.resumeTimer)
  }
});

export const Dialog = MySwal.mixin({
  customClass: {
    confirmButton: 'bg-primary text-white font-bold py-2 px-4 rounded-xl mx-2 shadow-lg shadow-primary/20',
    cancelButton: 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-bold py-2 px-4 rounded-xl mx-2 hover:bg-slate-200 dark:hover:bg-slate-700',
    popup: 'rounded-3xl dark:bg-slate-900 border border-slate-100 dark:border-slate-800',
    title: 'text-blue-900 dark:text-white',
    htmlContainer: 'text-slate-500 dark:text-slate-400'
  },
  buttonsStyling: false
});
