import { useState } from "react";
import { useAuthStore } from "../store/useAuthAtore";
import { Camera, Mail, User } from "lucide-react";
import toast from "react-hot-toast";

const ProfilePage = () => {
  const { authUser, isUpdatingProfile, updateProfile } = useAuthStore();
  const [selectedImg, setSelectedImg] = useState(null);

  let image = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAY1BMVEX///8AAAAcHBz8/Pz4+Pjz8/MwMDDU1NTJycnp6emysrK7u7uZmZnR0dGhoaHGxsZnZ2cYGBhGRkZPT0+BgYFXV1d2dnasrKxubm4SEhI2Njbf39+Ojo5fX18kJCSHh4c/Pz8IjE3EAAAEp0lEQVR4nO1b2YKqMAxVCiiLgCAyoIz+/1de5zomKai0tMF56Hm1DWmaPXW1cnBwcHBwcHBwcHBwcPg7CDbb7FCVYVhWhyzfBJ/mZ7USybFeS6iOsf9Jjvz8a/0URf4xvvL6OUs/qJOPsLS7vmbpB+F2cZbEoX3P0w3Hhe9w+z3J0g1eviRPzbSY7miW4+miyNINh4VYEiOe9mF/yeI4OxfhfsSVWISpo/zV70Mc4Y9Rchmo29cSPGXSJ7ssGi6Imk5akvLzlNDvtdlTq/dlQ4i5eYro14qRlGBZQde9XGYHfk++dX63MiULa14vShVq4lYScoUZJ0+BjqZQ7eO8QOKhFHx1jKsZfWiErvGosv6AXJ3YmEJBVUpJb1Dzi0qg6iqG/x2Kiit1Rx1RDh0YkpjyBYFf2Kju2eA5eAIzqrmSlt+Bus6j6qggGkUBOiueLPQM9HV2Mdtf+SBf6+yCyFyyMAXJm1YqAvfncWh6BF5qp7MNNLHliH9A3dOyoxMImKM4zR/EO60jR1BIcxTyoBylFlMY/1iZqrXCGOaqrExVf0hSoFNXPZ0qOZn6k9aHfkqLOuQJLUdEFt6DvFZqBKq4Z6mzwOEUOrsgCes4eCIZus4uuHSNJEwDYH46qdEWNvF0ZqM5h8YUmifzFNA0b5Vz9BNYR8HUT2jW2qJCPeRqJwRY9ymmVFjMsNV9Kxx6qDV3BDaOtNyIFk54cKUyAEsN9UpRH2Q+pGDh6ENYu7G0uTjJFeGJt8FIm4YTcXlLOnlvG5HG8Ok07a2VN2ShWuNoPoiuvxtT+Qe6jlHL74jp19bN8z76YBE3T1LP8Ib6SbmcyBPTRWZG/VrGZUtnM9vzYOym1XmYDb8YcLXu+mMa53mcHvvRDJcrEI/wYsb+DHzhZQiRTnNzx3mZad8deTfN0O1aF34HkE2ztF6nS8rJTybeJDwQxku9fBFbpbv7ZStfRFqnoZ+aQM0eZG6GN5qnT6HlNsHXYmrD8OULiopvhnVDPhaTd+3TJAp+ESVZUXqjRS2jbxj7zKLZjcKI2DVjl8+V5onD4ENV+tLgg6waLD6yOAd/cPwqeau/YpDAsETmQM4NSoXO2U6WVm9dVkKWU6b0Ab+RNhW2XYP06ub1y40hIukslgeRkt1dNLRDnOlOqzYoFQKaXd4d9akWa4iIuEN9P5jT3dZKZVEi1e8ZVIMQ93e2HANJ6LxZHfoNeXxm6YkXLYpnpiGn1pjEAMRrztZTYim9Db9A6BlYdGrhZAiB6XhpoKQCQ05nLiqMFHrTqyFwmmXeKPbxhIbuGG24NI3M+CwkNJU66oFpHoo5ufFrTTxfZUYIO69XY/Ukum5WSJztCYqK6mJCJoCoZ6xRK+pdjFQd0w4rIQsN0GTIDVT2Wo9uXgEDs4mrAtuz9PgJVN3E/mw5zgfw/ubTwKTFUuckskAQEoTWUskWzHvbIAHqKlu1ET4VnT9rg/TO2t8UIK3q51LAV0bWKiNIhGYPthheGc18Q0cAvq614jr/k3xoujfX/MwpjHAyPic84/q21rOMoC6dzZR3xz60VmwH3f6XpjWNcHBwcHBwcHBwcHBwcHiHf8wiLegUReF7AAAAAElFTkSuQmCC"


  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }

    const reader = new FileReader();

    reader.readAsDataURL(file);

    reader.onload = async () => {
      const base64Image = reader.result;
      setSelectedImg(base64Image);
      await updateProfile({ profilePic: base64Image });
    };
  };

  return (
    <div className="min-h-screen pt-20 pb-10">
      <div className="max-w-2xl mx-auto p-4 py-8">
        <div className="bg-base-300 rounded-xl p-6 space-y-8">
          <div className="text-center">
            <h1 className="text-2xl font-semibold ">Profile</h1>
            <p className="mt-2">Your profile information</p>
          </div>

          {/* avatar upload section */}

          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <img
                src={selectedImg || authUser.profilePic || image}
                alt="Profile"
                className="size-32 rounded-full object-cover border-4 "
              />
              <label
                htmlFor="avatar-upload"
                className={`
                  absolute bottom-0 right-0 
                  bg-base-content hover:scale-105
                  p-2 rounded-full cursor-pointer 
                  transition-all duration-200
                  ${isUpdatingProfile ? "animate-pulse pointer-events-none" : ""}
                `}
              >
                <Camera className="w-5 h-5 text-base-200" />
                <input
                  type="file"
                  id="avatar-upload"
                  className="hidden"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={isUpdatingProfile}
                />
              </label>
            </div>
            <p className="text-sm text-zinc-400">
              {isUpdatingProfile ? "Uploading..." : "Click the camera icon to update your photo"}
            </p>
          </div>

          <div className="space-y-6">
            <div className="space-y-1.5">
              <div className="text-sm text-zinc-400 flex items-center gap-2">
                <User className="w-4 h-4" />
                Full Name
              </div>
              <p className="px-4 py-2.5 bg-base-200 rounded-lg border">{authUser?.fullName}</p>
            </div>

            <div className="space-y-1.5">
              <div className="text-sm text-zinc-400 flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email Address
              </div>
              <p className="px-4 py-2.5 bg-base-200 rounded-lg border">{authUser?.email}</p>
            </div>
          </div>

          <div className="mt-6 bg-base-300 rounded-xl p-6">
            <h2 className="text-lg font-medium  mb-4">Account Information</h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between py-2 border-b border-zinc-700">
                <span>Member Since</span>
                <span>{authUser?.createdAt?.split("T")[0]}</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span>Account Status</span>
                <span className="text-green-500">Active</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ProfilePage;
