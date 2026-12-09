import{ useState } from "react";
import ChangePasswordModal from "../../modals/LinkAccountModal";

function App() {
  const [isOpen, setIsOpen] = useState(false);


  return (
    <div className="min-h-screen   flex flex-col items-center justify-center p-4">
      
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-500"
      >
        Open Change Password Modal
      </button>

      {isOpen && <ChangePasswordModal onClose={() => setIsOpen(false)} />}
    </div>
  );
}

export default App;
