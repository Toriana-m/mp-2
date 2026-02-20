import styled from "styled-components";
import type {Food} from "../interfaces/Food.ts";
import FoodPreview from "./FoodPreview.tsx";

const AllFoodsDiv = styled.div`
    display: flex;
    flex-flow: row wrap;
    justify-content: space-evenly;
    background-color: #FFF8E1;
    padding: 20px;
`;

export default function FoodList(props: { data: Food[] }) {
    return (
        <AllFoodsDiv>
            {props.data.map((food) => {
                return <FoodPreview key={food.id} food={food} />;
            })}
        </AllFoodsDiv>
    );
}