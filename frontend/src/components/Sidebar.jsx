import { useEffect, useState } from "react";
import { useChatStore } from "../store/useChatStore.js";
// import { useAuthStore } from "../store/useAuthStore.js";
import SidebarSkeleton from "./skeletons/SidebarSkeleton.jsx";
import { Users } from "lucide-react";

const Sidebar = () => {
  const { getUsers, users, selectedUser, setSelectedUser, isUsersLoading } = useChatStore();

  
  const [showOnlineOnly, setShowOnlineOnly] = useState(false);

  useEffect(() => {
    getUsers();
  }, [getUsers]);

  let image = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAY1BMVEX///8AAAAcHBz8/Pz4+Pjz8/MwMDDU1NTJycnp6emysrK7u7uZmZnR0dGhoaHGxsZnZ2cYGBhGRkZPT0+BgYFXV1d2dnasrKxubm4SEhI2Njbf39+Ojo5fX18kJCSHh4c/Pz8IjE3EAAAEp0lEQVR4nO1b2YKqMAxVCiiLgCAyoIz+/1de5zomKai0tMF56Hm1DWmaPXW1cnBwcHBwcHBwcHBwcPg7CDbb7FCVYVhWhyzfBJ/mZ7USybFeS6iOsf9Jjvz8a/0URf4xvvL6OUs/qJOPsLS7vmbpB+F2cZbEoX3P0w3Hhe9w+z3J0g1eviRPzbSY7miW4+miyNINh4VYEiOe9mF/yeI4OxfhfsSVWISpo/zV70Mc4Y9Rchmo29cSPGXSJ7ssGi6Imk5akvLzlNDvtdlTq/dlQ4i5eYro14qRlGBZQde9XGYHfk++dX63MiULa14vShVq4lYScoUZJ0+BjqZQ7eO8QOKhFHx1jKsZfWiErvGosv6AXJ3YmEJBVUpJb1Dzi0qg6iqG/x2Kiit1Rx1RDh0YkpjyBYFf2Kju2eA5eAIzqrmSlt+Bus6j6qggGkUBOiueLPQM9HV2Mdtf+SBf6+yCyFyyMAXJm1YqAvfncWh6BF5qp7MNNLHliH9A3dOyoxMImKM4zR/EO60jR1BIcxTyoBylFlMY/1iZqrXCGOaqrExVf0hSoFNXPZ0qOZn6k9aHfkqLOuQJLUdEFt6DvFZqBKq4Z6mzwOEUOrsgCes4eCIZus4uuHSNJEwDYH46qdEWNvF0ZqM5h8YUmifzFNA0b5Vz9BNYR8HUT2jW2qJCPeRqJwRY9ymmVFjMsNV9Kxx6qDV3BDaOtNyIFk54cKUyAEsN9UpRH2Q+pGDh6ENYu7G0uTjJFeGJt8FIm4YTcXlLOnlvG5HG8Ok07a2VN2ShWuNoPoiuvxtT+Qe6jlHL74jp19bN8z76YBE3T1LP8Ib6SbmcyBPTRWZG/VrGZUtnM9vzYOym1XmYDb8YcLXu+mMa53mcHvvRDJcrEI/wYsb+DHzhZQiRTnNzx3mZad8deTfN0O1aF34HkE2ztF6nS8rJTybeJDwQxku9fBFbpbv7ZStfRFqnoZ+aQM0eZG6GN5qnT6HlNsHXYmrD8OULiopvhnVDPhaTd+3TJAp+ESVZUXqjRS2jbxj7zKLZjcKI2DVjl8+V5onD4ENV+tLgg6waLD6yOAd/cPwqeau/YpDAsETmQM4NSoXO2U6WVm9dVkKWU6b0Ab+RNhW2XYP06ub1y40hIukslgeRkt1dNLRDnOlOqzYoFQKaXd4d9akWa4iIuEN9P5jT3dZKZVEi1e8ZVIMQ93e2HANJ6LxZHfoNeXxm6YkXLYpnpiGn1pjEAMRrztZTYim9Db9A6BlYdGrhZAiB6XhpoKQCQ05nLiqMFHrTqyFwmmXeKPbxhIbuGG24NI3M+CwkNJU66oFpHoo5ufFrTTxfZUYIO69XY/Ukum5WSJztCYqK6mJCJoCoZ6xRK+pdjFQd0w4rIQsN0GTIDVT2Wo9uXgEDs4mrAtuz9PgJVN3E/mw5zgfw/ubTwKTFUuckskAQEoTWUskWzHvbIAHqKlu1ET4VnT9rg/TO2t8UIK3q51LAV0bWKiNIhGYPthheGc18Q0cAvq614jr/k3xoujfX/MwpjHAyPic84/q21rOMoC6dzZR3xz60VmwH3f6XpjWNcHBwcHBwcHBwcHBwcHiHf8wiLegUReF7AAAAAElFTkSuQmCC"

  if (isUsersLoading) return <SidebarSkeleton />;

  return (
    <aside className="h-full w-20 lg:w-72 border-r border-base-300 flex flex-col transition-all duration-200">
      <div className="border-b border-base-300 w-full p-5">
        <div className="flex items-center gap-2">
          <Users className="size-6" />
          <span className="font-medium hidden lg:block">Contacts</span>
        </div>
        {/* TODO: Online filter toggle */}
        <div className="mt-3 hidden lg:flex items-center gap-2">
          <label className="cursor-pointer flex items-center gap-2">
            <input
              type="checkbox"
              checked={showOnlineOnly}
              onChange={(e) => setShowOnlineOnly(e.target.checked)}
              className="checkbox checkbox-sm"
            />
            <span className="text-sm">Show online only</span>
          </label>
          {/* <span className="text-xs text-zinc-500">({onlineUsers.length - 1} online)</span> */}
        </div>
      </div>

      <div className="overflow-y-auto w-full py-3">
        {users.map((user) => (
          <button
            key={user._id}
            onClick={() => setSelectedUser(user)}
            className={`
              w-full p-3 flex items-center gap-3 cursor-pointer
              hover:bg-base-300 transition-colors
              ${selectedUser?._id === user._id ? "bg-base-300 ring-1 ring-base-300" : ""}
            `}
          >
            <div className="relative mx-auto lg:mx-0 ">
              <img
                src={user.profilePic || image}
                alt={user.fullName}
                className="size-12 object-cover rounded-full"
              />
              {/* {onlineUsers.includes(user._id) && (
                <span
                  className="absolute bottom-0 right-0 size-3 bg-green-500 
                  rounded-full ring-2 ring-zinc-900"
                />
              )} */}
            </div>

            {/* User info - only visible on larger screens */}
            <div className="hidden lg:block text-left min-w-0">
              <div className="font-medium truncate">{user.fullName}</div>
              {/* <div className="text-sm text-zinc-400">
                {onlineUsers.includes(user._id) ? "Online" : "Offline"}
              </div> */}
            </div>
          </button>
        ))}

        {/* {filteredUsers.length === 0 && (
          <div className="text-center text-zinc-500 py-4">No online users</div>
        )} */}
      </div>
    </aside>
  );
};
export default Sidebar;