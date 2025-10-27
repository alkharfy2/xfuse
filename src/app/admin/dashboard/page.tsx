import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { logout } from '../actions';

// Mock data since Firestore is not initialized on the server
const mockMessages = [
    {
      id: '1',
      name: 'John Doe',
      email: 'john.doe@example.com',
      message: 'This is a test message. I am interested in your services.',
    },
    {
      id: '2',
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      message: 'Hello, I would like to inquire about your pricing for social media management.',
    },
    {
        id: '3',
        name: 'Ahmed Ali',
        email: 'ahmed.ali@example.com',
        message: 'Can you please provide more information about your brand strategy services?',
    }
  ];
  

async function getContactMessages() {
    // This is a mock function. In a real scenario with credentials, 
    // this would fetch from Firestore.
    return mockMessages;
}

export default async function AdminDashboard() {
    const cookieStore = cookies();
    const session = cookieStore.get('session');

    if (!session || session.value !== 'admin') {
        return redirect('/admin');
    }

    let messages = [];
    let error = null;
    try {
        // We are calling the mock function here
        messages = await getContactMessages();
    } catch (e: any) {
        error = e.message;
    }

    return (
        <div className="bg-gray-900 text-white min-h-screen p-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl">Admin Dashboard</h1>
            <form action={logout}>
              <button type="submit" className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">
                Logout
              </button>
            </form>
          </div>
          {error && (
            <div className="bg-red-500 text-white p-4 rounded-lg shadow-md mb-6">
              <h2 className="text-xl font-bold mb-2">Error</h2>
              <p>{error}</p>
            </div>
          )}
          <div className="bg-gray-800 p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-4">Contact Messages</h2>
            <div className="space-y-4">
              {messages.length > 0 ? (
                messages.map((msg: any) => (
                  <div key={msg.id} className="bg-gray-700 p-4 rounded-lg">
                    <p className="font-bold">{msg.name}</p>
                    <p className="text-gray-400">{msg.email}</p>
                    <p className="mt-2">{msg.message}</p>
                  </div>
                ))
              ) : (
                <p>No messages found.</p>
              )}
            </div>
          </div>
        </div>
      );
}
