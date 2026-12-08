import { getInitials } from '../../utils/formatters';

export default function Avatar({ name, src, size = 36 }) {
  return (
    <div
      className="avatar"
      style={{
        width: size,
        height: size,
        fontSize: Math.max(11, Math.round(size * 0.36)),
      }}
      title={name}
    >
      {src ? <img src={src} alt={name || 'User avatar'} /> : getInitials(name)}
    </div>
  );
}
