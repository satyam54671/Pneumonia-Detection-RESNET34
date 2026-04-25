import streamlit as st
from fastai.vision.all import *
from PIL import Image
import pandas as pd
import time
import base64

# --- Page Configuration ---
st.set_page_config(
    page_title="PneumoNet | AI Healthcare",
    page_icon="🏥",
    layout="wide",
    initial_sidebar_state="expanded",
)

# --- Assets ---
LOGO_SVG = """
<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="40" height="40" rx="8" fill="#0061FF"/>
    <path d="M20 10V30M10 20H30" stroke="white" stroke-width="4" stroke-linecap="round"/>
</svg>
"""

# --- Custom CSS (Modern SaaS / Medical Style) ---
def local_css():
    st.markdown(f"""
        <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        :root {{
            --primary: #0061FF;
            --primary-light: #E0EBFF;
            --secondary: #64748B;
            --success: #10B981;
            --danger: #EF4444;
            --warning: #F59E0B;
            --bg-page: #F8FAFC;
            --card-bg: #FFFFFF;
            --sidebar-bg: #0F172A;
        }}

        /* Global Reset */
        .main {{
            background-color: var(--bg-page);
        }}
        
        * {{
            font-family: 'Inter', sans-serif;
        }}
        
        h1, h2, h3, .plus-jakarta {{
            font-family: 'Plus Jakarta Sans', sans-serif !important;
            font-weight: 700;
        }}

        /* Sidebar Styling */
        [data-testid="stSidebar"] {{
            background-color: var(--sidebar-bg);
            border-right: 1px solid #1E293B;
        }}
        
        [data-testid="stSidebar"] * {{
            color: #CBD5E1 !important;
        }}
        
        .st-emotion-cache-16txtl3 {{
            padding-top: 2rem;
        }}

        /* Glass Cards / Dashboard Containers */
        .dashboard-card {{
            background: var(--card-bg);
            border: 1px solid #E2E8F0;
            border-radius: 16px;
            padding: 1.5rem;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -2px rgba(0, 0, 0, 0.05);
            margin-bottom: 1.5rem;
            transition: all 0.2s ease-in-out;
        }}
        
        .dashboard-card:hover {{
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
            border-color: var(--primary-light);
        }}

        /* Custom Metrics */
        .metric-card {{
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
        }}
        
        .metric-label {{
            font-size: 0.875rem;
            color: var(--secondary);
            font-weight: 500;
        }}
        
        .metric-value {{
            font-size: 1.5rem;
            color: #0F172A;
            font-weight: 700;
        }}

        /* Status Badges */
        .badge {{
            padding: 0.25rem 0.75rem;
            border-radius: 9999px;
            font-size: 0.75rem;
            font-weight: 600;
            display: inline-flex;
            align-items: center;
            gap: 0.375rem;
        }}
        
        .badge-success {{ background: #D1FAE5; color: #065F46; }}
        .badge-danger {{ background: #FEE2E2; color: #991B1B; }}
        .badge-warning {{ background: #FEF3C7; color: #92400E; }}

        /* Buttons */
        .stButton>button {{
            background: var(--primary);
            color: white;
            border-radius: 10px;
            border: none;
            font-weight: 600;
            padding: 0.5rem 1rem;
            transition: opacity 0.2s;
        }}
        
        .stButton>button:hover {{
            opacity: 0.9;
            color: white;
            border: none;
        }}

        /* Animations */
        @keyframes slideUp {{
            from {{ opacity: 0; transform: translateY(20px); }}
            to {{ opacity: 1; transform: translateY(0); }}
        }}
        
        .animate-up {{
            animation: slideUp 0.5s ease-out forwards;
        }}
        </style>
    """, unsafe_allow_html=True)

# --- Model Loading ---
@st.cache_resource
def load_model():
    try:
        return load_learner('export.pkl')
    except Exception as e:
        st.error(f"Error loading model: {e}")
        return None

learn = load_model()

# --- Utility Functions ---
def get_prediction(img_bytes):
    img = PILImage.create(img_bytes)
    pred, pred_idx, probs = learn.predict(img)
    return pred, probs[pred_idx], probs

# --- Application Layout ---
local_css()

# Navigation logic
if 'page' not in st.session_state:
    st.session_state.page = 'Home'

def set_page(page_name):
    st.session_state.page = page_name

# Sidebar
with st.sidebar:
    st.markdown(f"<div style='display: flex; align-items: center; gap: 12px; margin-bottom: 2rem;'>{LOGO_SVG} <h2 style='margin: 0; color: white;'>PneumoNet</h2></div>", unsafe_allow_html=True)
    
    st.markdown("### MAIN MENU")
    if st.button("🏠 Dashboard", key="btn_home", use_container_width=True):
        set_page('Home')
    if st.button("📤 Upload Scan", key="btn_upload", use_container_width=True):
        set_page('Upload')
    if st.button("ℹ️ About Project", key="btn_about", use_container_width=True):
        set_page('About')
    
    st.markdown("<br><br>", unsafe_allow_html=True)
    st.markdown("### SYSTEM LOG")
    st.caption("AI Model: ResNet50_v2")
    st.caption("Ready for Analysis")
    
    st.markdown("<div style='position: fixed; bottom: 20px; left: 20px;'>", unsafe_allow_html=True)
    st.caption("© 2026 HealthTech AI")
    st.markdown("</div>", unsafe_allow_html=True)

# --- Main Content Area ---

if st.session_state.page == 'Home':
    st.markdown("<div class='animate-up'>", unsafe_allow_html=True)
    
    # Header Section
    st.title("Medical Analysis Dashboard")
    st.markdown("<p style='color: #64748B; font-size: 1.1rem;'>Welcome back, Practitioner. Here's your system overview.</p>", unsafe_allow_html=True)
    
    # Hero Metrics
    col1, col2, col3, col4 = st.columns(4)
    with col1:
        st.markdown("<div class='dashboard-card'><div class='metric-label'>Daily Analyses</div><div class='metric-value'>1,284</div><div style='color: #10B981; font-size: 0.8rem;'>↑ 12% vs yesterday</div></div>", unsafe_allow_html=True)
    with col2:
        st.markdown("<div class='dashboard-card'><div class='metric-label'>Avg. Confidence</div><div class='metric-value'>96.4%</div><div style='color: #10B981; font-size: 0.8rem;'>+0.2% improvement</div></div>", unsafe_allow_html=True)
    with col3:
        st.markdown("<div class='dashboard-card'><div class='metric-label'>Processing Latency</div><div class='metric-value'>1.4s</div><div style='color: #10B981; font-size: 0.8rem;'>Optimized</div></div>", unsafe_allow_html=True)
    with col4:
        st.markdown("<div class='dashboard-card'><div class='metric-label'>System Status</div><div class='metric-value'>Healthy</div><div class='badge badge-success'>Operational</div></div>", unsafe_allow_html=True)

    # Secondary Section
    c1, c2 = st.columns([2, 1])
    with c1:
        st.markdown("<div class='dashboard-card'><h3>Platform Capabilities</h3>", unsafe_allow_html=True)
        st.write("PneumoNet provides automated chest X-ray screening for clinical decision support. Our AI is trained to detect multi-class pathologies including viral and bacterial pneumonia.")
        st.markdown("""
        - **Real-time Inference**: Sub-second processing on cloud-edge.
        - **High Precision**: Tuned for low false-negative rates in clinical settings.
        - **Secure Data**: HIPAA-ready processing (Simulation).
        """)
        if st.button("New Analysis →"):
            set_page('Upload')
            st.rerun()
        st.markdown("</div>", unsafe_allow_html=True)
    
    with c2:
        st.markdown("<div class='dashboard-card'><h3>Recent Activity</h3>", unsafe_allow_html=True)
        st.caption("Today, 10:45 AM")
        st.markdown("**Scan #8421** - <span class='badge badge-success'>Normal</span>", unsafe_allow_html=True)
        st.divider()
        st.caption("Today, 09:30 AM")
        st.markdown("**Scan #8420** - <span class='badge badge-danger'>Pneumonia</span>", unsafe_allow_html=True)
        st.divider()
        st.caption("Yesterday, 04:15 PM")
        st.markdown("**Scan #8419** - <span class='badge badge-success'>Normal</span>", unsafe_allow_html=True)
        st.markdown("</div>", unsafe_allow_html=True)
    
    st.markdown("</div>", unsafe_allow_html=True)

elif st.session_state.page == 'Upload':
    st.title("Automated X-Ray Screening")
    st.markdown("<p style='color: #64748B;'>Upload a high-resolution chest X-ray in PA or AP view.</p>", unsafe_allow_html=True)
    
    col_up, col_res = st.columns([1, 1])
    
    with col_up:
        st.markdown("<div class='dashboard-card'>", unsafe_allow_html=True)
        uploaded_file = st.file_uploader("Upload Image", type=["jpg", "jpeg", "png"], label_visibility="collapsed")
        
        if uploaded_file:
            img = Image.open(uploaded_file)
            st.image(img, use_container_width=True, caption="Diagnostic Input")
            if st.button("RUN AI DIAGNOSTICS", use_container_width=True):
                with st.spinner("AI Analysis in progress..."):
                    pred, conf, all_probs = get_prediction(uploaded_file)
                    time.sleep(0.8)
                    st.session_state.results = {
                        'pred': pred,
                        'conf': float(conf),
                        'all_probs': all_probs
                    }
        st.markdown("</div>", unsafe_allow_html=True)
        
        st.info("💡 **Tip:** Ensure the image is clear and encompasses the entire chest cavity for maximum accuracy.")

    with col_res:
        if 'results' in st.session_state and uploaded_file:
            res = st.session_state.results
            st.markdown("<div class='dashboard-card animate-up'>", unsafe_allow_html=True)
            st.subheader("Diagnostic Report")
            
            # Classification Result
            if res['pred'] == 'NORMAL':
                st.markdown(f"<div style='background: #D1FAE5; padding: 2rem; border-radius: 12px; text-align: center; margin-bottom: 1.5rem;'>", unsafe_allow_html=True)
                st.markdown(f"<h1 style='color: #065F46; margin: 0;'>{res['pred']}</h1>", unsafe_allow_html=True)
                st.markdown(f"<p style='color: #065F46; opacity: 0.8;'>No abnormalities detected</p></div>", unsafe_allow_html=True)
            else:
                st.markdown(f"<div style='background: #FEE2E2; padding: 2rem; border-radius: 12px; text-align: center; margin-bottom: 1.5rem;'>", unsafe_allow_html=True)
                st.markdown(f"<h1 style='color: #991B1B; margin: 0;'>{res['pred']}</h1>", unsafe_allow_html=True)
                st.markdown(f"<p style='color: #991B1B; opacity: 0.8;'>Pathology identified</p></div>", unsafe_allow_html=True)
            
            # Confidence
            st.write(f"**Diagnostic Confidence:** {res['conf']:.2%}")
            st.progress(res['conf'])
            
            # Detailed Breakdown
            st.markdown("<br><h4>Probability Breakdown</h4>", unsafe_allow_html=True)
            labels = learn.dls.vocab
            for i, label in enumerate(labels):
                p = float(res['all_probs'][i])
                st.caption(f"{label}")
                st.progress(p)
                
            st.markdown("</div>", unsafe_allow_html=True)
            
            # Medical Disclaimer Card
            st.markdown("""
            <div style='background: #FFFBEB; border-left: 4px solid #F59E0B; padding: 1rem; border-radius: 8px;'>
                <p style='color: #92400E; margin: 0; font-size: 0.85rem;'>
                    <strong>CRITICAL NOTICE:</strong> This AI-generated report is a screening tool, not a clinical diagnosis. 
                    All results must be verified by a board-certified radiologist or medical professional.
                </p>
            </div>
            """, unsafe_allow_html=True)
        else:
            st.markdown("""
            <div style='display: flex; flex-direction: column; align-items: center; justify-content: center; height: 300px; color: #94A3B8; border: 2px dashed #E2E8F0; border-radius: 16px;'>
                <p>Upload a scan to view diagnostic report</p>
            </div>
            """, unsafe_allow_html=True)

elif st.session_state.page == 'About':
    st.markdown("<div class='animate-up'>", unsafe_allow_html=True)
    st.title("Project Overview")
    
    col1, col2 = st.columns(2)
    with col1:
        st.markdown("<div class='dashboard-card'>", unsafe_allow_html=True)
        st.subheader("What is Pneumonia?")
        st.write("Pneumonia is an infection that inflames the air sacs in one or both lungs. The air sacs may fill with fluid or pus (purulent material), causing cough with phlegm or pus, fever, chills, and difficulty breathing.")
        st.markdown("</div>", unsafe_allow_html=True)
        
        st.markdown("<div class='dashboard-card'>", unsafe_allow_html=True)
        st.subheader("Deep Learning in Radiology")
        st.write("Convolutional Neural Networks (CNNs) like ResNet50 have revolutionized medical image analysis. By identifying subtle textures and density changes in pixel data, these models can assist radiologists in prioritizing critical cases and reducing diagnostic error.")
        st.markdown("</div>", unsafe_allow_html=True)

    with col2:
        st.markdown("<div class='dashboard-card'>", unsafe_allow_html=True)
        st.subheader("Model Specifications")
        st.json({
            "Architecture": "ResNet50",
            "Dataset": "Chest X-Ray Images (Pneumonia)",
            "Training Epochs": 10,
            "Optimizer": "Adam",
            "Learning Rate": "1e-3 (1cycle policy)"
        })
        st.markdown("</div>", unsafe_allow_html=True)
    
    st.markdown("</div>", unsafe_allow_html=True)
