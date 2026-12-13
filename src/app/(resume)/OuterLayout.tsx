"use client";

import { Suspense } from "react";
import InnerLayout from "./InnerLayout";

function OuterLayout({ poppins, children }: { poppins: any; children: React.ReactNode }) {
	return (
		<Suspense fallback={<div>Loading...</div>}>
			<InnerLayout poppins={poppins}>{children}</InnerLayout>
		</Suspense>
	);
}

export default OuterLayout;
