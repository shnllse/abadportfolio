import React from "react";
import { faBriefcase } from "@fortawesome/free-solid-svg-icons";

import Card from "../common/card";

import "./styles/works.css";

const Works = () => {
	return (
		<div className="works">
			<Card
				icon={faBriefcase}
				title="SCHOOL"
				body={
					<div className="works-body">
						<div className="work">
							<div className="work-title">University of Cabuyao <span className="work-duration-years">2023 - Present</span></div>
						</div>

						<div className="work">
							<div className="work-title">Kapayapaan Integrated School <span className="work-duration-years">2022 - 2023</span></div>
						</div>
					</div>
				}
			/>
		</div>
	);
};

export default Works;
