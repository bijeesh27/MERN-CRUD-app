import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { useSelector, useDispatch } from "react-redux";
import { updateUserProfile, reset } from "../features/auth/authSlice";

const Profile = () => {
  const { user, isSuccess, isError, message } = useSelector(
    (state) => state.auth,
  );
  const dispatch = useDispatch();

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (user) {
      setName(user.name);
    }
  }, [user]);

  useEffect(() => {
    if (isError) {
      toast.error(message);
    }
    if (isSuccess && isEditing) {
      toast.success(message || "Profile Updated!");
      setIsEditing(false);
      setImage(null);
      dispatch(reset());
    }
  }, [isError, isSuccess, isEditing, message, dispatch]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  // State for errors
  const [formErrors, setFormErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setFormErrors({ name: "Name is required" });
      return;
    }
    const formData = new FormData();
    formData.append("name", name);
    if (image) {
      formData.append("image", image);
    }
    dispatch(updateUserProfile(formData));
    setFormErrors({});
  };

  if (!user) {
    return (
      <div className="text-center text-slate-400 mt-20">Loading profile...</div>
    );
  }

  // --- Derived State & Helpers ---
  // Construct the full URL for the profile image if it exists
  const profileImageUrl = user.profileImage
    ? `http://localhost:5000/${user.profileImage.replace(/\\/g, "/")}`
    : null;

  // Helper for dynamic badge styling based on role
  const roleBadgeClass =
    user.role === "admin"
      ? "bg-purple-500/20 text-purple-300 border border-purple-500/50"
      : "bg-green-500/20 text-green-300 border border-green-500/50";

  return (
    <div className="max-w-4xl mx-auto pb-10">
      {/* ... (Header Section and Main Card top part are skipped as they are unchanged) ... */}

      {/* Header Section */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          My Profile
        </h1>
        <button
          onClick={() => {
            setIsEditing(!isEditing);
            setFormErrors({});
          }}
          className={`px-6 py-2 rounded-lg font-medium transition-colors border ${
            isEditing
              ? "bg-slate-800 text-slate-300 border-slate-600 hover:bg-slate-700"
              : "bg-indigo-600 text-white border-transparent hover:bg-indigo-700"
          }`}
        >
          {isEditing ? "Cancel Edit" : "Edit Profile"}
        </button>
      </div>

      {/* Main Card */}
      <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-2xl overflow-hidden shadow-2xl">
        {/* Banner with Gradient */}
        <div className="h-32 bg-gradient-to-r from-indigo-600 to-purple-600"></div>

        <div className="px-8 pb-8">
          {/* Profile Avatar & Badge Section */}
          <div className="relative flex justify-between items-end -mt-12 mb-8">
            <div className="bg-slate-900 p-1 rounded-full relative group">
              <div className="h-24 w-24 rounded-full bg-slate-700 flex items-center justify-center text-3xl font-bold text-slate-300 border-4 border-slate-900 overflow-hidden">
                {/* Show Preview -> OR -> Show Server Image -> OR -> Show Initials */}
                {preview ? (
                  <img
                    src={preview}
                    alt="Preview"
                    className="h-full w-full object-cover"
                  />
                ) : profileImageUrl ? (
                  <img
                    src={profileImageUrl}
                    alt="Profile"
                    className="h-full w-full object-cover"
                  />
                ) : user.name ? (
                  user.name.charAt(0).toUpperCase()
                ) : (
                  "U"
                )}
              </div>

              {/* Image Upload Overlay (Only in Edit Mode) */}
              {isEditing && (
                <label className="absolute bottom-0 right-0 bg-indigo-600 p-2 rounded-full cursor-pointer hover:bg-indigo-700 transition-colors shadow-lg border-2 border-slate-900">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                </label>
              )}
            </div>

            {/* Role Badge */}
            <span
              className={`px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${roleBadgeClass}`}
            >
              {user.role || "User"}
            </span>
          </div>

          {/* Form or View Mode */}
          {isEditing ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (formErrors.name) setFormErrors({});
                  }}
                  className={`w-full bg-slate-900/50 border rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                    formErrors.name ? "border-red-500" : "border-slate-600"
                  }`}
                  placeholder="Enter your name"
                />
                {formErrors.name && (
                  <p className="text-red-500 text-xs mt-1">{formErrors.name}</p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">
                  Email Address
                </label>
                <input
                  type="email"
                  value={user.email}
                  disabled
                  className="w-full bg-slate-900/30 border border-slate-700 rounded-lg px-4 py-3 text-slate-400 cursor-not-allowed"
                />
                <p className="text-xs text-slate-500">
                  Email cannot be changed
                </p>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors shadow-lg shadow-green-500/20"
                >
                  Save Changes
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-wider text-slate-500 font-semibold">
                    Full Name
                  </label>
                  <div className="text-slate-200 font-medium text-lg px-4 py-3 bg-slate-900/50 rounded-lg border border-slate-700/50">
                    {user.name}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-wider text-slate-500 font-semibold">
                    Email Address
                  </label>
                  <div className="text-slate-200 font-medium text-lg px-4 py-3 bg-slate-900/50 rounded-lg border border-slate-700/50">
                    {user.email}
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-700/50">
                <h3 className="text-lg font-semibold text-white mb-4">
                  Account Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-slate-900/30 p-4 rounded-xl border border-slate-700/30">
                    <div className="text-slate-400 text-sm">Member Since</div>
                    <div className="text-slate-200 font-medium mt-1">
                      {user.createdAt
                        ? new Date(user.createdAt).toLocaleDateString()
                        : "N/A"}
                    </div>
                  </div>
                  <div className="bg-slate-900/30 p-4 rounded-xl border border-slate-700/30">
                    <div className="text-slate-400 text-sm">Status</div>
                    <div className="text-green-400 font-medium mt-1">
                      Active
                    </div>
                  </div>
                  <div className="bg-slate-900/30 p-4 rounded-xl border border-slate-700/30">
                    <div className="text-slate-400 text-sm">Last Login</div>
                    <div className="text-slate-200 font-medium mt-1">
                      Just Now
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
