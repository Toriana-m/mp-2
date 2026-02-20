import styled from "styled-components";

const Button = styled.button`
    background-color:  #4E342E;
  padding: 10px 20px;
  margin: 20px 0;
  font-size: calc(10px + 2vmin);
    
`;

export default function ReloadButton() {
    const Reload = () => {
        window.location.reload();
    };

    return <Button onClick={Reload}>Get New Food</Button>;
}