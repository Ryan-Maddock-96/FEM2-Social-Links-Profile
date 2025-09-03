import styled, { ThemeProvider } from "styled-components";
import ProfileInfo from "./components/ProfileInfo";
import { theme } from "./theme";
import Socials from "./components/Socials";

const Wrapper = styled.main`
  display: flex;
  flex-direction: column;
  padding: 3em;
  background: ${theme.colors.backgroundLight};
  border-radius: 15px;
  gap: ${theme.spacing.xl};
`;

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Wrapper>
        <ProfileInfo />
        <Socials />
      </Wrapper>
    </ThemeProvider>
  );
}

export default App;
