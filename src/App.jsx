import { BrowserRouter, Routes, Route } from "react-router-dom";
import routers from "@/routers/routers";
import { Suspense } from "react";
import { SideBarContext, SidebarProvider } from "@/contexts/SideBarProvider";
import SideBar from "@components/SideBar/SideBar";
import { StoreProvider } from "@/contexts/StoreProvider";
import { ToastProvider } from "@/contexts/ToastProvider";

function App() {
    return (
        <StoreProvider>
            <ToastProvider>
                <SidebarProvider>
                    <BrowserRouter>
                        <SideBar />
                        <Suspense fallback={<div>Loading...</div>}>
                            <Routes>
                                {routers.map((item) => (
                                    <Route
                                        key={item.path}
                                        path={item.path}
                                        element={<item.component />}
                                    />
                                ))}

                                <Route
                                    path="*"
                                    element={<h1>404 - Not Found</h1>}
                                />
                            </Routes>
                        </Suspense>
                    </BrowserRouter>
                </SidebarProvider>
            </ToastProvider>
        </StoreProvider>
    );
}

export default App;
