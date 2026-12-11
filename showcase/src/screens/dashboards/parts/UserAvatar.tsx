import { Avatar, type AvatarProps } from "@ds";

const USERS_BASE = `${import.meta.env.BASE_URL}images/users`;

/** Foto de cada pessoa do feed (arquivos copiados do Spark); sem entrada cai nas iniciais do DS. */
const USER_PHOTO: Readonly<Record<string, string>> = {
  "Lina Alves": "user-10.jpg",
  "Yasmin Alves": "user-4.jpg",
  "Diego Alves": "user-5.jpg",
  "Clara Neri": "user-6.jpg",
  "Zeca Leal": "user-2.jpg",
  "Miguel Alves": "user-1.jpg",
  "Ivo Farias": "user-6.jpg",
  "Sergio Alves": "user-6.jpg",
  "Tomas Neri": "user-3.jpg",
  "Miguel Neri": "user-10.jpg",
  "Fran Moura": "user-8.jpg",
  "Ursula Neri": "user-7.jpg",
  "Nina Pacheco": "user-4.jpg",
  "Breno Alves": "user-5.jpg",
  "Gael Leal": "user-6.jpg",
  "Fabio Moura": "user-7.jpg",
  "Hugo Pacheco": "user-8.jpg",
};

/** `Avatar` do DS com a foto do usuário quando existir. */
export function UserAvatar(props: Omit<AvatarProps, "src">) {
  const file = USER_PHOTO[props.name];
  return <Avatar {...props} src={file ? `${USERS_BASE}/${file}` : undefined} />;
}
