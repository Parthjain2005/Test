import { useState, useEffect } from 'react';
import { getListings, validateListing, rejectListing } from '../services/admin.service';
import { toast } from 'react-hot-toast';

const Admin = () => {
  const [listings, setListings] = useState([]);

  const fetchListings = async () => {
    try {
      const { data } = await getListings();
      setListings(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchListings();
  }, []);

  const handleApprove = async (id) => {
    try {
      await validateListing(id);
      toast.success('Listing approved successfully.');
      fetchListings();
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  const handleReject = async (id) => {
    try {
      await rejectListing(id);
      toast.success('Listing rejected successfully.');
      fetchListings();
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  return (
    <div className="container mx-auto">
      <h1 className="text-4xl">Admin Dashboard</h1>
      <h2 className="text-2xl">Pending Listings</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {listings.map((listing) => (
          <div key={listing.id} className="border p-4 rounded-lg">
            <h2 className="text-2xl font-bold">{listing.name}</h2>
            <p>{listing.description}</p>
            <p>
              <strong>Price per slot:</strong> ${listing.pricePerSlot}
            </p>
            <p>
              <strong>Slots:</strong> {listing.slots}
            </p>
            <p>
              <strong>Proof of ownership:</strong> {listing.proofOfOwnership}
            </p>
            <div className="flex gap-4">
              <button
                className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
                onClick={() => handleApprove(listing.id)}
              >
                Approve
              </button>
              <button
                className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
                onClick={() => handleReject(listing.id)}
              >
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Admin;
