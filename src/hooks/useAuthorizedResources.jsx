import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { rolePower } from "../data/resources";

export function useAuthorizedResources(resources) {
  const { user } = useContext(AuthContext);

  return resources.filter(
    (r) => rolePower[user.role] >= rolePower[r.minRoleRequired]
  );
}
