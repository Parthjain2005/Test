import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getGroups } from '../services/group.service';

const Home = () => {
  const [groups, setGroups] = useState([]);

  useEffect(() => {
    const fetchGroups = async () => {
      try {
        const { data } = await getGroups();
        setGroups(data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchGroups();
  }, []);

  return (
    <div className="container mx-auto">
      <h1 className="text-4xl">Discover Groups</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {groups.map((group) => (
          <div key={group.id} className="border p-4 rounded-lg">
            <h2 className="text-2xl font-bold">{group.name}</h2>
            <p>{group.description}</p>
            <p>
              <strong>Price per slot:</strong> ${group.pricePerSlot}
            </p>
            <p>
              <strong>Slots filled:</strong> {group.slotsFilled} / {group.slots}
            </p>
            <Link to={`/group/${group.id}`} className="text-blue-500">
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
