import styled from "styled-components";
import data from "../data.json";

const SocialLinks = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1em;
  border-radius: 10px;
`;

const Button = styled.a`
  background: ${({ theme }) => theme.colors.backgroundLighter};
  color: ${({ theme }) => theme.colors.text};
  padding: 0.75em 1.5em;
  font-size: ${({ theme }) => theme.fontSizes.sm};
  border-radius: 5px;
  text-decoration: none;
  font-weight: bold;
  transition: background 0.3s;
  width: 100%;
  text-align: center;
  box-sizing: border-box;

  &:hover {
    background: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.backgroundLighter};
  }
`;

function Socials() {
  return (
    <SocialLinks>
      {data.socials.map((social) => (
        <Button href={social.url}>{social.name}</Button>
      ))}
    </SocialLinks>
  );
}

export default Socials;
