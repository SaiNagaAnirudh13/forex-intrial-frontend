import { useEffect } from "react";
import { Link, useLocation } from "wouter";
import { CreditCard, User, Settings, LogOut, Plus, Eye, RefreshCw } from "lucide-react";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  
  useEffect(() => {
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
      setLocation('/login');
    }
  }, [setLocation]);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    setLocation('/');
  };

  const userEmail = localStorage.getItem('userEmail') || 'demo@forexaccounting.com';

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-teal-primary to-teal-secondary rounded-full flex items-center justify-center">
                <CreditCard className="text-white w-4 h-4" />
              </div>
              <span className="text-xl font-bold text-gray-900">forex accounting</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-gray-600">Welcome, {userEmail}</span>
              <button
                onClick={handleLogout}
                className="flex items-center text-gray-600 hover:text-gray-900"
                data-testid="button-logout"
              >
                <LogOut className="w-4 h-4 mr-1" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Manage your forex cards and transactions</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Balance</p>
                <p className="text-2xl font-semibold text-gray-900">$2,450.00</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Cards</p>
                <p className="text-2xl font-semibold text-gray-900">2</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">This Month</p>
                <p className="text-2xl font-semibold text-gray-900">$1,230</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <RefreshCw className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Transactions</p>
                <p className="text-2xl font-semibold text-gray-900">47</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                <Eye className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cards Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm">
              <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-semibold text-gray-900">My Cards</h2>
                  <button className="bg-teal-primary hover:bg-teal-secondary text-white px-4 py-2 rounded-lg flex items-center">
                    <Plus className="w-4 h-4 mr-2" />
                    Add New Card
                  </button>
                </div>
              </div>
              
              <div className="p-6 space-y-4">
                {/* Card 1 */}
                <div className="border border-gray-200 rounded-lg p-4 hover:border-teal-primary transition-colors">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-lg"></div>
                      <div>
                        <p className="font-semibold text-gray-900">Travel Card</p>
                        <p className="text-sm text-gray-600">**** **** **** 4567</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">$1,200.00</p>
                      <p className="text-sm text-gray-600">Available</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded">View</button>
                    <button className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded">Reload</button>
                    <button className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded">Block</button>
                  </div>
                </div>
                
                {/* Card 2 */}
                <div className="border border-gray-200 rounded-lg p-4 hover:border-teal-primary transition-colors">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-10 bg-gradient-to-br from-teal-400 to-green-400 rounded-lg"></div>
                      <div>
                        <p className="font-semibold text-gray-900">Business Card</p>
                        <p className="text-sm text-gray-600">**** **** **** 8901</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">$1,250.00</p>
                      <p className="text-sm text-gray-600">Available</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded">View</button>
                    <button className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded">Reload</button>
                    <button className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded">Block</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full text-left flex items-center p-3 hover:bg-gray-50 rounded-lg">
                  <Plus className="w-5 h-5 text-teal-primary mr-3" />
                  Apply for New Card
                </button>
                <button className="w-full text-left flex items-center p-3 hover:bg-gray-50 rounded-lg">
                  <RefreshCw className="w-5 h-5 text-teal-primary mr-3" />
                  Reload Card
                </button>
                <button className="w-full text-left flex items-center p-3 hover:bg-gray-50 rounded-lg">
                  <Eye className="w-5 h-5 text-teal-primary mr-3" />
                  View Transactions
                </button>
                <button className="w-full text-left flex items-center p-3 hover:bg-gray-50 rounded-lg">
                  <Settings className="w-5 h-5 text-teal-primary mr-3" />
                  Account Settings
                </button>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Amazon Purchase</p>
                    <p className="text-xs text-gray-600">Dec 15, 2024</p>
                  </div>
                  <p className="text-sm font-semibold text-red-600">-$89.99</p>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Card Reload</p>
                    <p className="text-xs text-gray-600">Dec 12, 2024</p>
                  </div>
                  <p className="text-sm font-semibold text-green-600">+$500.00</p>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Hotel Payment</p>
                    <p className="text-xs text-gray-600">Dec 10, 2024</p>
                  </div>
                  <p className="text-sm font-semibold text-red-600">-$250.00</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}