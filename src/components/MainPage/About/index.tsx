"use client";

import React from "react";
import styles from "./about.module.css";
import CustomHeadingWithSubheading from "../../UI/CustomHeadingWithSubheading";
import { motion } from "framer-motion";
// import TagGroup from "@/components/UI/TagGroup";

function About() {
	return (
		<motion.div className="animated-content" initial={{ opacity: 0, y: 80 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: "easeOut" }} viewport={{ once: true }}>
			<section id="about">
				<CustomHeadingWithSubheading headingText="About Me" subHeadingText="let me introduce my self" />

				<div className={styles.about_content}>
					<div className={styles.left}>
						4.5+ <br />
						years of experiences
					</div>
					<div>
						<div className={styles.about_me}>
							<p>
								Hi, I&#39;m Vaibhav &#128075; I&#39;m a Full Stack Developer with 4.5+ years of experience building scalable, user-focused web applications with React.js, Next.js,
								TypeScript, and Node.js.
							</p>
							<p>
								I&#39;ve delivered enterprise portals on AWS, Salesforce-integrated systems, payment integrations, Web3 platforms, and an AI-powered assistant using LLMs and RAG. I
								enjoy turning complex requirements into clean, intuitive experiences, with a focus on performance and maintainability.
							</p>
							<p>Right now, I&#39;m exploring AI-powered frontend applications, React Query, and advanced TypeScript.</p>
						</div>
						{/* <TagGroup
						items={["4.5+ Years Experience", "React.js & Next.js", "AWS & Salesforce"]}
					/> */}
					</div>
				</div>
			</section>
		</motion.div>
	);
}

export default About;
