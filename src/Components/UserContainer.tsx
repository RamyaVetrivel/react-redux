import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "../redux/user/userAction";
import type { AppStateType } from "../redux/store";
import store from "../redux/store";

export type UserDispatchType = typeof store.dispatch;

function UserContainer() {
  const userState = useSelector((state: AppStateType) => state.user);
  const dispatch = useDispatch<UserDispatchType>();

  useEffect(() => {
    dispatch(fetchUsers());
  }, []);

 return (
    <div>
      {userState.loading && <h2>Loading...</h2>}
      {userState.error && <h2>{userState.error} Error</h2>}
      {!userState.loading && !userState.error && (
        <>
          <h2>User List</h2>
          <div>
            {userState.users.map((user: any) => (
              <p key={user.id}>{user.name}</p>
            ))}
          </div>
        </>
      )}
    </div>
  );

}

export default UserContainer;
