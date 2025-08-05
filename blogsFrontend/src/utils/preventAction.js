import { toast } from 'react-hot-toast';

export const blockUserActions = (title = 'Blog') => {
  const preventActions = (e) => {
    const key = e.key.toLowerCase();

    if (key === 'printscreen') {
      navigator.clipboard.writeText('Screenshot blocked!');
      document.body.style.filter = 'blur(8px)';
      setTimeout(() => {
        document.body.style.filter = 'none';
      }, 1000);
      toast.error("Screenshot is blocked");
      e.preventDefault();
    }

    if (
      (e.ctrlKey && ['c', 'v', 'u', 'x', 'p'].includes(key)) ||
      e.key === 'F12' ||
      (e.ctrlKey && e.shiftKey && ['i', 'j'].includes(key))
    ) {
      e.preventDefault();
      toast.error("Action not allowed");
    }
  };

  const disableRightClick = (e) => {
    e.preventDefault();
    toast.error("Right click disabled");
  };

  const handleVisibilityChange = () => {
    if (document.hidden) {
      document.title = "Recording blocked!";
    } else {
      document.title = title;
    }
  };

  const blockPrint = () => {
    toast.error("Printing is disabled");
    return false;
  };

  // Add event listeners
  window.addEventListener('keydown', preventActions);
  document.addEventListener('contextmenu', disableRightClick);
  document.addEventListener('visibilitychange', handleVisibilityChange);
  window.onbeforeprint = blockPrint;

  // Cleanup
  return () => {
    window.removeEventListener('keydown', preventActions);
    document.removeEventListener('contextmenu', disableRightClick);
    document.removeEventListener('visibilitychange', handleVisibilityChange);
    window.onbeforeprint = null;
  };
};
