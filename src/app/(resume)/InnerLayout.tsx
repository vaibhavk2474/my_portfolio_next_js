import Header from "@/features/resume/UI/Header";
import Menu from "@/features/resume/UI/Menu";
import Nav from "@/features/resume/UI/Nav";
import Profile from "@/features/resume/UI/Profile";
import { Box } from "@mui/material";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

const bg_color = "#001822";

function InnerLayout({ poppins, children }: { poppins: any; children: React.ReactNode }) {
	const searchParams = useSearchParams();
	const currentPath = searchParams.get("path");
	return (
		<Box component={"body"} className={poppins.className + " " + `inner_layout-container`}>
			<Box className="inner_layout-mobile">
				<Nav />
				{currentPath === "about" && (
					<Suspense fallback="Loading...">
						<Profile />
					</Suspense>
				)}
				{children}
			</Box>
			<Box className="inner_layout">
				<Header />
				<Suspense fallback="Loading...">
					<Profile />
				</Suspense>
				{children}
				<Menu />
			</Box>
		</Box>
	);
}

export default InnerLayout;
