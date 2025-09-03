import styled from "styled-components";
import image from "../assets/images/avatar-jessica.jpeg";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: ${({ theme, spacing }) => theme.spacing[spacing] || theme.spacing.md}; 
  padding: 0 25px 0;
`;
const ProfileImage = styled.img`
  width: 100px;
  height: 100px;
  border-radius: 50%;
`;
const Text = styled.p`
  margin: 0;
  color: ${({ theme, color }) => theme.colors[color] || theme.colors.text};
  font-size: ${({ theme, size }) => theme.fontSizes[size] || theme.fontSizes.md};
  ${({ variant }) =>
    variant === "title" &&
    `
      font-family: 'Inter SemiBold';
      font-size: 1.5em;
    `}
`;

function ProfileInfo() {
  return (
    <Container spacing="lg">
      <ProfileImage src={image} alt="Jessica Smith" />
      <Container spacing="sm">
        <Text variant="title">Jessica Randall</Text>
        <Text color="primary">London, United Kingdom</Text>
      </Container>
      <Text size="sm">"Front-end developer and avid reader"</Text>
    </Container>
  );
}

export default ProfileInfo;
