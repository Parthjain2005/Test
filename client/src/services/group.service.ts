import api from './api';

export const getGroups = () => {
  return api.get('/groups');
};

export const getGroupById = (id) => {
  return api.get(`/groups/${id}`);
};

export const createGroup = (groupData) => {
  return api.post('/groups', groupData);
};

export const requestToJoinGroup = (groupId) => {
  return api.post(`/groups/${groupId}/request-join`);
};
