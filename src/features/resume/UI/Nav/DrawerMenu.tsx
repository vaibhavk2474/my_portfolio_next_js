import React from "react";
import MenuIcon from "@mui/icons-material/Menu";
import { Drawer, IconButton } from "@mui/material";
import Menu from "../Menu";

const Anchor = "right";
function DrawerMenu() {
	const [open, setOpen] = React.useState(false);

	const toggleDrawer = (anchor: string, open: boolean) => (event: React.KeyboardEvent | React.MouseEvent) => {
		if (event.type === "keydown" && ((event as React.KeyboardEvent).key === "Tab" || (event as React.KeyboardEvent).key === "Shift")) {
			return;
		}

		setOpen(open);
	};

	return (
		<div>
			<IconButton color="inherit" onClick={toggleDrawer(Anchor, true)}>
				<MenuIcon />
			</IconButton>

			<Drawer anchor={Anchor} open={open} onClose={toggleDrawer(Anchor, false)}>
				<Menu />
			</Drawer>
		</div>
	);
}

export default DrawerMenu;
