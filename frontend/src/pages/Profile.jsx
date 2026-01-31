import { useState, useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { useUser } from "../context/useUserContext";

function Profile() {
  const { uploadProfile } = useAuth();
  const { user } = useUser();

  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  // ✅ Load existing profile pic
  useEffect(() => {
    if (user?.profilePic) {
      setPreview(user.profilePic);
    }
  }, [user]);

  const handleProfileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = async () => {
      try {
        const base64 = reader.result;
        setPreview(base64); // instant preview
        setLoading(true);

        const result = await uploadProfile(base64);
        console.log(result);

        // Optional: update preview with cloud URL
        if (result?.result?.profilePic) {
          setPreview(result.result.profilePic);
        }

      } catch (err) {
        console.error("Upload failed:", err.message);
      } finally {
        setLoading(false);
      }
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-sm text-center">
        
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Update Profile Picture
        </h2>

        <div className="flex justify-center mb-4">
          <div className="w-32 h-32 rounded-full bg-gray-200 overflow-hidden border-4 border-gray-300 shadow">
            {preview ? (
              <img
                src={preview}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400 text-sm">
                No Image
              </div>
            )}
          </div>
        </div>

        <label className="cursor-pointer inline-block bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition duration-200">
          {loading ? "Uploading..." : "Choose Photo"}
          <input
            type="file"
            accept="image/*"
            onChange={handleProfileUpload}
            className="hidden"
            disabled={loading}
          />
        </label>

        {loading && (
          <p className="text-sm text-gray-500 mt-3">
            Please wait while we upload your photo...
          </p>
        )}
      </div>
    </div>
  );
}

export default Profile;
