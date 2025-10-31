# **App Name**: SkillPath

## Core Features:

- Firebase Authentication: Enable secure user login and signup using Firebase Authentication, storing user profiles with name, email, role (student, teacher, admin), and profile picture.
- Dashboard Feed: Display posts from the 'posts' collection, sorted by timestamp. Each post includes the author's name, caption, image, and timestamp. Implement basic Like and Comment interactions.
- Notice Board: Filter and display posts of type 'notice' in a card format, including the title, teacher's name, and timestamp.
- Content Upload: Enable users to upload posts with a caption and image. Allow selection of post type ('post' or 'notice'). Store the image in Firebase Storage and the data in the 'posts' collection.
- Profile Management: Display the user's name, role, email, and profile picture. Allow users to upload and change their profile picture, updating both Firestore and Storage.
- Admin Dashboard: Provide an admin dashboard, visible only to users with the 'admin' role, to manage users and posts. Admins can delete inappropriate posts and manage notices.
- AI Notice Summarization Tool: Integrate the Gemini API to summarize lengthy notices to save the admin's time when verifying.

## Style Guidelines:

- Primary color: Indigo (#4F46E5) to reflect intellect and professionalism.
- Background color: Light gray (#F2F2F7), providing a clean and modern base.
- Accent color: Violet (#9333EA) for interactive elements and highlights.
- Body and headline font: 'PT Sans', a humanist sans-serif with a balance of warmth and modernity, will be used for both headlines and body text.
- Use consistent and clear icons for navigation and actions, adhering to a minimalist design.
- Implement a modern card layout with rounded corners and subtle shadows for content display. A responsive design will ensure optimal viewing on both mobile and desktop devices.
- Incorporate subtle animations and transitions for a smooth and engaging user experience.