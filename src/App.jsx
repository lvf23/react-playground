import { Routes, Route, useLocation, useNavigate } from "react-router";
import { Tabs, TabsList, TabsTrigger } from "./components/ui/tabs";

import Home from "./pages/Home";
import TicTacToe from "./pages/TicTacToe";

export default function App() {
    const { pathname } = useLocation();
    const navigate = useNavigate();
    const activeTab = pathname === "/tictactoe" ? "/tictactoe" : "/";

    return (
        <div>
            <Tabs
                className="mb-4"
                value={activeTab}
                onValueChange={(path) => navigate(path)}
            >
                <TabsList>
                    <TabsTrigger value="/">Home</TabsTrigger>
                    <TabsTrigger value="/tictactoe">Tic Tac Toe</TabsTrigger>
                </TabsList>
            </Tabs>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/tictactoe" element={<TicTacToe />} />
            </Routes>
        </div>
    );
}
