export const CURRENT_USER_ID = 'u-mohamed-salah'

const USERS = [
  { id: 'u-mohamed-salah', name: 'Mohamed Salah', role: 'Project Manager', tone: 'brand' },
  { id: 'u-ramzy-khaled', name: 'Ramzy Khaled', role: 'Frontend Developer', tone: 'purple' },
  { id: 'u-sohaib-rady', name: 'Sohaib Rady', role: 'Backend Developer', tone: 'success' },
  { id: 'u-mohamed-ahmed', name: 'Mohamed Ahmed', role: 'UI/UX Designer', tone: 'warning' },
  { id: 'u-ali-mohamed', name: 'Ali Mohamed', role: 'QA Engineer', tone: 'pink' },
  { id: 'u-khaled-mousa', name: 'Khaled Mousa', role: 'DevOps Engineer', tone: 'danger' },
  { id: 'u-mahmoud-farrag', name: 'Mahmoud Farrag', role: 'UI/UX Designer', tone: 'brand' },
  { id: 'u-adham-mohamed', name: 'Adham Mohamed', role: 'Mobile Developer', tone: 'purple' },
  { id: 'u-gaia-emam', name: 'Gaia Emam', role: 'Product Owner', tone: 'success' },
  { id: 'u-anas-mohamed', name: 'Anas Mohamed', role: 'Data Analyst', tone: 'warning' },
]

const USERS_BY_ID = new Map(USERS.map((user) => [user.id, user]))

export const getUser = (userId) => USERS_BY_ID.get(userId)

export const getUsers = (userIds) => userIds.map(getUser).filter(Boolean)

export const getCurrentUser = () => USERS_BY_ID.get(CURRENT_USER_ID)
