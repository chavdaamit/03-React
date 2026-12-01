import React from "react";

const Read = ({ users }) => {
  return (
    <>
      <h3>All Registered</h3>

      <table border={2}>
        <thead>
          <tr>
            <th>Id</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, index) => {
            return (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{user.Email}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
};

export default Read;
