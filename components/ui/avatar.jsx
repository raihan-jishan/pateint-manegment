export const NameAvatar = ({ name = "", index = 0 }) => {
  const colors = [
    'bg-green-300', 
    'bg-pink-300', 
    'bg-blue-300', 
    'bg-yellow-300', 
    'bg-red-300', 
    'bg-purple-300', 
    'bg-indigo-300',
  ];

  // 1. Ensure we use the index to pick a color
  const avatarColor = colors[index % colors.length];

  // 2. Handle cases where name might be empty or not a string
  const nameParts = typeof name === 'string' ? name.trim().split(' ') : [];
  
  const firstLetter = nameParts[0] ? nameParts[0][0].toUpperCase() : '';
  const lastLetter = nameParts.length > 1 ? nameParts[nameParts.length - 1][0].toUpperCase() : '';
  
  const initials = firstLetter + lastLetter;

  return (
    <div className={`inline-flex items-center justify-center w-10 h-10 overflow-hidden ${avatarColor} text-gray-800 rounded-full`}>
      <span className="font-medium">{initials}</span>
    </div>
  );
};