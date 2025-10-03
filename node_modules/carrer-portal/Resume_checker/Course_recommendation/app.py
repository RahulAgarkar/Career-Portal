from dotenv import load_dotenv
import streamlit as st
import os
import google.generativeai as genai

# Load environment variables
load_dotenv()

# Configure the Google Gemini API
genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))

# Streamlit App configuration
st.set_page_config(page_title="Course Recommendation System")
st.header("Top Course Recommendation System")

# Input for course description
course_description = st.text_area("Describe the type of course you're looking for:", key="input")

# ✅ Updated Prompt Template
PROMPT_TEMPLATE = """
Recommend the top 5 most relevant and up-to-date online courses for the topic: "{description}".
For each course, include:
1. Course Title
2. A brief Description (2–3 lines)
3. A valid, working link to the course

Only recommend courses from {platform}. Ensure all links are working and publicly accessible.
Present results in a clean and readable format.
"""

# Functions with updated prompts
def get_youtube_courses(description):
    prompt = PROMPT_TEMPLATE.format(description=description, platform="YouTube")
    model = genai.GenerativeModel('gemini-1.5-flash')
    response = model.generate_content([prompt])
    return response.text

def get_coursera_courses(description):
    prompt = PROMPT_TEMPLATE.format(description=description, platform="Coursera")
    model = genai.GenerativeModel('gemini-1.5-flash')
    response = model.generate_content([prompt])
    return response.text

def get_udemy_courses(description):
    prompt = PROMPT_TEMPLATE.format(description=description, platform="Udemy")
    model = genai.GenerativeModel('gemini-1.5-flash')
    response = model.generate_content([prompt])
    return response.text

def get_other_platform_courses(description):
    prompt = PROMPT_TEMPLATE.format(description=description, platform="other platforms (excluding YouTube, Coursera, and Udemy)")
    model = genai.GenerativeModel('gemini-1.5-flash')
    response = model.generate_content([prompt])
    return response.text

# Actions for fetching courses
if st.button("YouTube Courses"):
    if course_description:
        st.write("Fetching YouTube courses...")
        response = get_youtube_courses(course_description)
        st.subheader("Top 5 YouTube Courses")
        st.write(response)
    else:
        st.write("Please provide a course description")

if st.button("Coursera Courses"):
    if course_description:
        st.write("Fetching Coursera courses...")
        response = get_coursera_courses(course_description)
        st.subheader("Top 5 Coursera Courses")
        st.write(response)
    else:
        st.write("Please provide a course description")

if st.button("Udemy Courses"):
    if course_description:
        st.write("Fetching Udemy courses...")
        response = get_udemy_courses(course_description)
        st.subheader("Top 5 Udemy Courses")
        st.write(response)
    else:
        st.write("Please provide a course description")

if st.button("Other Platform Courses"):
    if course_description:
        st.write("Fetching courses from other platforms...")
        response = get_other_platform_courses(course_description)
        st.subheader("Top 5 Courses from Other Platforms")
        st.write(response)
    else:
        st.write("Please provide a course description")

# Load More Button
if st.button("Load More Courses"):
    st.write("Fetching more courses...")
    response_youtube = get_youtube_courses(course_description)
    response_coursera = get_coursera_courses(course_description)
    response_udemy = get_udemy_courses(course_description)
    response_other = get_other_platform_courses(course_description)
    
    st.subheader("More YouTube Courses")
    st.write(response_youtube)
    
    st.subheader("More Coursera Courses")
    st.write(response_coursera)

    st.subheader("More Udemy Courses")
    st.write(response_udemy)
    
    st.subheader("More Courses from Other Platforms")
    st.write(response_other)
