import { type } from "arktype";

const ExpressionCarrier = type({
	expression: "string",
});

const result = ExpressionCarrier({ expression: "loaded successfully" });

if (result instanceof type.errors) {
	throw new Error(result.summary);
}

globalThis.__reproLoaded = true;
document.querySelector("#app").textContent = result.expression;
