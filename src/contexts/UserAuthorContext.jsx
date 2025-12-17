import { createContext, useState } from 'react';
// Create context object
export const userAuthorContextObj = createContext();

function UserAuthorContext({ children }) {
  const [currentUser,setCurrentUser] = useState({
    firstName: '',
    lastName: '',
    email: '',
    profileImageUrl: '',
    role: ''
  });

  return (
    <userAuthorContextObj.Provider value={{ currentUser, setCurrentUser}}>
     {children}
    </userAuthorContextObj.Provider>
  );
}

export default UserAuthorContext;
