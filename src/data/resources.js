export const resources = [
    { id: 1, name: "User Database", minRoleRequired: "Admin", status: "active" },
    { id: 2, name: "Content Editor", minRoleRequired: "Editor", status: "active" },
    { id: 3, name: "Analytics Dashboard", minRoleRequired: "Viewer", status: "archived" },
  ];
  
  export const rolePower = {
    Viewer: 1,
    Editor: 2,
    Admin: 3,
  };
  