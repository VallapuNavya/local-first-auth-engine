// import { useContext, useEffect, useState } from "react";
// import { AuthContext } from "../context/AuthContext";
// import { resources } from "../data/resources";
// import ResourceList from "../components/ResourceList";

// export default function Dashboard() {
//   const { user, logout } = useContext(AuthContext);
//   const [loading, setLoading] = useState(true);
//   const [data, setData] = useState([]);

//   useEffect(() => {
//     setTimeout(() => {
//       setData(resources);
//       setLoading(false);
//     }, 1000);
//   }, []);

//   if (loading) return <p>Loading...</p>;

//   return (
//     <>
//       <h2>Dashboard ({user.role})</h2>
//       <button onClick={logout}>Logout</button>
//       <ResourceList resources={data} userRole={user.role} />
//     </>
//   );
// }
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { resources as defaultResources } from "../data/resources";
import ResourceList from "../components/ResourceList";

export default function Dashboard() {
    const { user, logout } = useContext(AuthContext);
    const [loading, setLoading] = useState(true);
    const [resources, setResources] = useState(() => {
      const stored = localStorage.getItem("resources");
      return stored ? JSON.parse(stored) : [];
    });
  
    // STEP 3: load defaults if needed
    useEffect(() => {
      if (resources.length === 0) {
        setTimeout(() => {
          setResources(defaultResources);
          setLoading(false);
        }, 1000);
      } else {
        setLoading(false);
      }
    }, []);
  
    // ✅ STEP 4: persist resources (ADD THIS HERE)
    useEffect(() => {
      if (resources.length > 0) {
        localStorage.setItem("resources", JSON.stringify(resources));
      }
    }, [resources]);
  
    function updateStatus(id, newStatus) {
      setResources(prev =>
        prev.map(resource =>
          resource.id === id
            ? { ...resource, status: newStatus }
            : resource
        )
      );
    }
  
    function deleteResource(id) {
      setResources(prev =>
        prev.filter(resource => resource.id !== id)
      );
    }
  
    if (loading) return <p>Loading...</p>;
  
    return (
      <>
        <h2>Dashboard ({user.role})</h2>
        <button onClick={logout}>Logout</button>
  
        <ResourceList
          resources={resources}
          userRole={user.role}
          updateStatus={updateStatus}
          deleteResource={deleteResource}
        />
      </>
    );
  }
  