import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getGroupById } from '../services/group.service';
import { requestToJoinGroup } from '../services/group.service';
import { toast } from 'react-hot-toast';

const Group = () => {
  const { id } = useParams();
  const [group, setGroup] = useState(null);

  useEffect(() => {
    const fetchGroup = async () => {
      try {
        const { data } = await getGroupById(id);
        setGroup(data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchGroup();
  }, [id]);

  const handleJoinRequest = async () => {
    try {
      await requestToJoinGroup(id);
      toast.success('Request to join group sent successfully.');
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  if (!group) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mx-auto">
      <h1 className="text-4xl">{group.name}</h1>
      <p>{group.description}</p>
      <p>
        <strong>Price per slot:</strong> ${group.pricePerSlot}
      </p>
      <p>
        <strong>Slots filled:</strong> {group.slotsFilled} / {group.slots}
      </p>
      <button
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        onClick={handleJoinRequest}
      >
        Request to Join
      </button>
    </div>
  );
};

export default Group;
