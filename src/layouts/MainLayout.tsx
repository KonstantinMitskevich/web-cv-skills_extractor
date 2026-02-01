import React from 'react';

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <div>
            <header>
                <h1>CV Skills Extractor</h1>
            </header>
            <main>{children}</main>
            <footer>
                <p>&copy; 2023 CV Skills Extractor</p>
            </footer>
        </div>
    );
};

export default MainLayout;