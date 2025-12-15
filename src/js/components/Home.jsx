import React, { useState } from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";

//create your first component
const Home = () => {

	const [color, setColor] = useState("red")

	const changeColor = () => {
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
				<div className={`trafficLightRed rounded-circle bg-danger ${color === "red" ? "brightnessRed" : ""}`} onClick={() => setColor("red")}></div>
				<div className={`trafficLightYellow rounded-circle bg-warning ${color === "yellow" ? "brightnessYellow" : ""}`} onClick={() => setColor("yellow")}></div>
				<div className={`trafficLightGreen rounded-circle bg-success ${color === "green" ? "brightnessGreen" : ""}`} onClick={() => setColor("green")}></div>
			</div>
			<div className="botonera mt-4">
				<div className="btn btn-primary mx-2 p-2" onClick={() => changeColor(color)}>Change color</div>
			</div>

		</div>
	);
};

export default Home;