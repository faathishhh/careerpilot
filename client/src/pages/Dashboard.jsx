import React from 'react'

import TopNavBar from "../components/dashboard/TopNavBar";
import WelcomeBanner from "../components/dashboard/WelcomeBanner";
import SideBar from '../components/dashboard/SideBar';
import Statics from '../components/dashboard/Statics';

const Dashboard = () => {
    return (
        <div className="min-h-screen bg-slate-50">

            <SideBar />

            <div className="md:ml-64">

                <TopNavBar />

                <main className="p-6 lg:p-8">

                    <WelcomeBanner />

                    <div className="mt-8">
                        <Statics />
                    </div>

                </main>

            </div>

        </div>
    );
};

export default Dashboard;