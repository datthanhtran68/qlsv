// File: src/App.jsx
import React from 'react';
import StudentList from './components/StudentList';

function App() {
    return (
        <div className="min-h-screen bg-gray-50 py-4">
            {/* Component mẹ gói toàn bộ giao diện */}
            <StudentList />
        </div>
    );
}

export default App;
