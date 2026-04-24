import { PropaneSharp } from "@mui/icons-material";
import { hover } from "@testing-library/user-event/dist/hover";
import styled from "styled-components";

export const StyledButton = styled.button`
  border: 2px solid black;
  background-color: ${(props) =>
    props.variant === "outline" ? "white" : "green"};
  color: ${(props) =>
    (props.variant === "outline" ? "green" : "white")};
`;


export const FancyButton = styled(StyledButton)`
background-color: red;
border: none;
color: yellow

`;

export const SubmitButton = styled(StyledButton).attrs({
    type: "submit",

})`
  box-shadow: 0 9px #999;
  &:active{
    background-color: ${(props) =>
    props.varient !== "outline" ? "#fff" : "#4caf50"};
    box-shadow: 0 5px #666;
    transform: translateY(4px);
  }
`

export const DarkButton = styled(StyledButton)`
  border: 2px solid ${(props) => props.theme.dark.primary};
  background-color: ${(props) => props.theme.dark.primary};
  color: ${(props) => props.theme.dark.text};
`

export const LiightButton = styled(StyledButton)`
 border: 2px solid ${(props) => props.theme.light.primary};
 background-color: ${(props) => props.theme.light.back};
 color: ${(props) => props.theme.light.back};
 `

 export const GreenButton = styled()