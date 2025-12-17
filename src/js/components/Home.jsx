import React, { useState } from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";

//create your first component
const Home = () => {

	const [color, setColor] = useState("red")
	const [active, setActive] = useState(false)

	const changeColor = () => {
		active ?
			setColor((previusColor) => {
				switch (previusColor) {
					case "red":
						return "yellow";
					case "yellow":
						return "green";
					case "green":
						return "purple";
					case "purple":
						return "red";
					default:
						return "red";
				}
			})

			:

			setColor((previusColor) => {
				switch (previusColor) {
					case "red":
						return "yellow";
					case "yellow":
						return "green";
					case "green":
						return "red";
					default:
						return "red";
				}
			})
	};

	return (
		<div className="container d-flex flex-column align-items-center">
			<div className="trafficLightTop bg-dark"></div>
			<div className="trafficLightBody bg-dark d-flex flex-column justify-content-around align-items-center rounded">
				<div className={`trafficLightRed rounded-circle bg-danger ${color === "red" ? "brightnessRed" : ""} ${active ? "purpleAdded" : ""}`} onClick={() => setColor("red")}></div>
				<div className={`trafficLightYellow rounded-circle bg-warning ${color === "yellow" ? "brightnessYellow" : ""} ${active ? "purpleAdded" : ""}`} onClick={() => setColor("yellow")}></div>
				<div className={`trafficLightGreen rounded-circle bg-success ${color === "green" ? "brightnessGreen" : ""} ${active ? "purpleAdded" : ""}`} onClick={() => setColor("green")}></div>
				{/* {active && (
					<div className={`trafficLightPurple rounded-circle bg-purple ${color === "purple" ? "brightnessPurple" : ""} ${active ? "purpleAdded" : ""}`} onClick={() => setColor("purple")}></div>
				)} */}
				{/* Buscando en internet he visto que no es recomendable usar el condicional anterior porque no funciona si las variables no son estricatemente boleanos */}
				{active ? <div className={`trafficLightPurple rounded-circle bg-purple ${color === "purple" ? "brightnessPurple" : ""} ${active ? "purpleAdded" : ""}`} onClick={() => setColor("purple")}></div> : "none"}
			</div>
			<div className="botonera mt-4">
				<div className="btn btn-primary mx-2 p-2" onClick={() => changeColor(color)}>Change color</div>
				<div className="btn btn-primary mx-2 p-2" onClick={() => setActive(!active)}>Add/remove purple</div>
			</div>

		</div>
	);
};

export default Home;