const db = require("../config/db");

const saveProfile = (data, callback)=>{

  const query = `
INSERT INTO github_profiles
(
  username,
  name,
  followers,
  following,
  public_repos,
  public_gists,
  github_score,
  developer_level
)
VALUES (?,?,?,?,?,?,?,?)

ON DUPLICATE KEY UPDATE

name = VALUES(name),
followers = VALUES(followers),
following = VALUES(following),
public_repos = VALUES(public_repos),
public_gists = VALUES(public_gists),
github_score = VALUES(github_score),
developer_level = VALUES(developer_level)
`;

  db.query(
    query,
    [
      data.username,
      data.name,
      data.followers,
      data.following,
      data.public_repos,
      data.public_gists,
      data.github_score,
      data.developer_level
    ],
    callback
  );
};
const getAllProfiles = (callback) => {
  db.query(
    "SELECT * FROM github_profiles",
    callback
  );
};

const getProfileByUsername = (username, callback) => {
  db.query(
    "SELECT * FROM github_profiles WHERE username = ?",
    [username],
    callback
  );
};


module.exports = {
  saveProfile,
  getAllProfiles,
  getProfileByUsername
};