import { type } from "arktype";

const ExpressionCarrier = type({
	expression: "string",
});

const result = ExpressionCarrier({ expression: "loaded successfully" });

document.querySelector("#app").textContent = result.expression;
