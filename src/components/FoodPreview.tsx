
import styled from "styled-components";
import type { Food } from "../interfaces/Food.ts";


const Card = styled.div`
    width: 100%;
    max-width: 700px;
    padding: 16px;
    display: flex;
    margin: 12px 0;
    align-items: center;
    border: 1px solid #E0CFC2;;
`;

const Img = styled.img`
  width: 100%;
    height: auto;
  border-radius: 10px;
  display: block;
`;

export default function FoodPreview({ food }: { food: Food }) {
    return (
        <Card>
            <p>ID: {food.id}</p>
            <p><strong>Category:</strong> {food.category}</p>
            <Img src={food.image} alt={food.category} />
        </Card>
    );
}