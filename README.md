
# ReviewInsight AI

ระบบวิเคราะห์ความคิดเห็นของลูกค้าร้านอาหารด้วยปัญญาประดิษฐ์ โดยใช้เทคนิค Aspect-Based Sentiment Analysis (ABSA) ร่วมกับ Deep Learning, Hybrid Natural Language Processing และ Business Analytics

![Python](https://img.shields.io/badge/Python-3.12-blue)
![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-Backend-green)
![PyTorch](https://img.shields.io/badge/PyTorch-Deep%20Learning-orange)
![Docker](https://img.shields.io/badge/Docker-Supported-blue)

---

## 1. ที่มาและความสำคัญของโครงการ

ในปัจจุบันความคิดเห็นของลูกค้าบนแพลตฟอร์มออนไลน์เป็นแหล่งข้อมูลสำคัญที่ช่วยให้ผู้ประกอบการสามารถประเมินคุณภาพสินค้าและบริการได้ อย่างไรก็ตาม เมื่อมีความคิดเห็นจำนวนมาก การอ่านและวิเคราะห์ข้อมูลด้วยตนเองอาจใช้เวลานานและไม่สามารถสรุปปัญหาได้อย่างมีประสิทธิภาพ

การวิเคราะห์ความคิดเห็นแบบทั่วไป (Sentiment Analysis) มักจำแนกความคิดเห็นทั้งข้อความออกเป็น Positive, Neutral หรือ Negative ซึ่งอาจไม่เพียงพอสำหรับความคิดเห็นที่กล่าวถึงหลายประเด็นและมีความรู้สึกแตกต่างกันภายในข้อความเดียวกัน

ReviewInsight AI จึงถูกพัฒนาขึ้นโดยใช้เทคนิค Aspect-Based Sentiment Analysis เพื่อระบุประเด็นที่ลูกค้ากล่าวถึงและวิเคราะห์ความรู้สึกของแต่ละประเด็นแยกจากกัน พร้อมนำผลลัพธ์มาประมวลผลเป็นข้อมูลเชิงธุรกิจที่สามารถนำไปใช้ประกอบการตัดสินใจได้

### ตัวอย่างการวิเคราะห์

ข้อความความคิดเห็นของลูกค้า:

> The pizza was delicious, but the waiter was rude.

ผลลัพธ์จากระบบ:

| Aspect | Category | Subcategory | Sentiment |
|---|---|---|---|
| pizza | Food | Taste | Positive |
| waiter | Service | Staff Attitude | Negative |

ระบบสามารถแยกแยะได้ว่าลูกค้ามีความคิดเห็นเชิงบวกต่อรสชาติอาหาร แต่มีความคิดเห็นเชิงลบต่อการบริการของพนักงาน

---

## 2. วัตถุประสงค์ของโครงการ

1. เพื่อศึกษาและเปรียบเทียบประสิทธิภาพของโมเดลสำหรับงาน Aspect-Based Sentiment Analysis
2. เพื่อพัฒนาโมเดล Target-aware DistilBERT สำหรับจำแนกความรู้สึกของแต่ละ Aspect
3. เพื่อพัฒนากระบวนการ Hybrid NLP Pipeline สำหรับตรวจจับและจัดหมวดหมู่ Aspect
4. เพื่อพัฒนาระบบ Web Application สำหรับวิเคราะห์ความคิดเห็นของลูกค้า
5. เพื่อนำผลการวิเคราะห์มาสร้างข้อมูลเชิงธุรกิจสำหรับระบุจุดแข็งและประเด็นที่ควรปรับปรุง
6. เพื่อพัฒนาระบบที่สามารถติดตั้งและใช้งานได้ผ่าน Docker Compose

---

## 3. ความสามารถของระบบ

- วิเคราะห์ความคิดเห็นแบบ Aspect-Based Sentiment Analysis
- จำแนกความรู้สึกด้วย Target-aware DistilBERT
- ตรวจจับ Explicit Aspect และ Implicit Aspect
- จัดหมวดหมู่ Aspect โดยพิจารณาจากบริบทของข้อความ
- วิเคราะห์ความคล้ายคลึงทางความหมายด้วย MiniLM
- วิเคราะห์ความคิดเห็นทีละข้อความ (Single Analysis)
- วิเคราะห์ความคิดเห็นจำนวนมาก (Bulk Analysis)
- รองรับไฟล์ CSV, XLSX และ TXT
- แสดงผลสถิติผ่าน Interactive Dashboard
- ค้นหาและกรองประวัติการวิเคราะห์
- วิเคราะห์จุดแข็งและโอกาสในการปรับปรุงธุรกิจ
- จัดการ Custom Aspect Dictionary
- ส่งออกรายงานในรูปแบบ Excel
- จัดเก็บประวัติการวิเคราะห์ผ่าน IndexedDB
- รองรับการติดตั้งระบบด้วย Docker Compose

---

## 4. เทคโนโลยีที่ใช้

| ส่วนประกอบ | เทคโนโลยี |
|---|---|
| Frontend | Next.js, React, TypeScript |
| UI Framework | Tailwind CSS, shadcn/ui |
| Icons | Lucide React |
| Data Visualization | Recharts |
| Backend | Python, FastAPI |
| Deep Learning | PyTorch |
| NLP Framework | Hugging Face Transformers |
| Sentiment Classification | Target-aware DistilBERT |
| Semantic Similarity | all-MiniLM-L6-v2 |
| Browser Storage | IndexedDB |
| Excel Report | ExcelJS |
| Backend Testing | Pytest |
| Frontend Testing | Vitest |
| Containerization | Docker |
| Local Deployment | Docker Compose |
| Version Control | Git, GitHub |

---

## 5. สถาปัตยกรรมระบบ (System Architecture)

ระบบแบ่งออกเป็น 3 ส่วนหลัก ได้แก่

### Frontend

รับข้อมูลความคิดเห็นจากผู้ใช้งาน ติดต่อกับ Backend ผ่าน REST API และแสดงผลการวิเคราะห์ในรูปแบบ Dashboard, ตารางข้อมูล และรายงานเชิงธุรกิจ

### Backend

รับผิดชอบการตรวจจับ Aspect การจัดหมวดหมู่ การประมวลผลด้วยโมเดล AI และส่งผลลัพธ์กลับไปยัง Frontend

### AI Processing

ประกอบด้วย Hybrid Aspect Extraction, Context-aware Categorization, Semantic Similarity และ Target-aware Sentiment Classification

```mermaid
flowchart TD
    A[User Browser] --> B[Next.js Frontend]
    B --> C[FastAPI Backend]
    C --> D[Hybrid Aspect Extraction]
    D --> E[Aspect Categorization]
    E --> F[Target-aware DistilBERT]
    F --> G[Structured Analysis Results]
    G --> B
    B --> H[IndexedDB]
    B --> I[Analytics Dashboard]
    B --> J[Business Insights]
    B --> K[Excel Reports]
```

---

## 6. การพัฒนาโมเดล AI

### 6.1 Dataset

โครงการใช้ชุดข้อมูล SemEval-2014 Task 4: Aspect-Based Sentiment Analysis ในหมวด Restaurant Reviews สำหรับการพัฒนาและประเมินประสิทธิภาพของโมเดล

ชุดข้อมูลประกอบด้วยข้อความความคิดเห็น ประเด็นที่ถูกกล่าวถึง และป้ายกำกับความรู้สึกของแต่ละ Aspect

Sentiment ที่ใช้ในการจำแนกประกอบด้วย:

- Negative
- Neutral
- Positive

### 6.2 การศึกษาและเปรียบเทียบโมเดลเบื้องต้น

ในขั้นตอนการศึกษาเบื้องต้น ได้ทำการทดลองโมเดลหลายรูปแบบสำหรับงานจำแนกความรู้สึกระดับ Category รวมถึงแนวทาง Question-based Classification

| Model | Macro F1-score |
|---|---:|
| TF-IDF + Logistic Regression | 59.97% |
| LSTM | 56.94% |
| GRU | 53.29% |
| DistilBERT | 70.99% |
| Question-based DistilBERT | 69.96% |

จากผลการทดลอง DistilBERT มีประสิทธิภาพสูงที่สุดในกลุ่มโมเดลที่นำมาเปรียบเทียบเบื้องต้น จึงถูกเลือกเป็นพื้นฐานสำหรับพัฒนา Target-aware Sentiment Classification ในขั้นตอนถัดไป

### 6.3 Target-aware DistilBERT

โมเดลได้รับการพัฒนาเพิ่มเติมโดยใช้ Target Markers เพื่อระบุตำแหน่งของ Aspect ที่ต้องการวิเคราะห์ภายในข้อความ

ตัวอย่างข้อความต้นฉบับ:

```text
The pizza was delicious, but the waiter was rude.
```

เมื่อต้องการวิเคราะห์ pizza:

```text
The [TGT] pizza [/TGT] was delicious, but the waiter was rude.
```

เมื่อต้องการวิเคราะห์ waiter:

```text
The pizza was delicious, but the [TGT] waiter [/TGT] was rude.
```

เทคนิคนี้ช่วยให้โมเดลได้รับข้อมูลเกี่ยวกับเป้าหมายที่ต้องการจำแนกความรู้สึกโดยเฉพาะ

### 6.4 Model Configuration

| Parameter | Value |
|---|---|
| Architecture | DistilBERT |
| Parameters | 66,957,315 |
| Vocabulary Size | 30,524 |
| Maximum Sequence Length | 128 |
| Number of Labels | 3 |
| Optimizer | AdamW |
| Learning Rate | 2e-5 |
| Training Batch Size | 16 |
| Training Epochs | 3 |
| Random Seed | 42 |

### 6.5 การทดลอง Fine-tuning

ได้ทำการทดลอง Fine-tuning ทั้งหมด 3 รูปแบบ เพื่อศึกษาผลของการเพิ่ม Synthetic Training Data

| Model | Training Dataset |
|---|---|
| Model A | Original Dataset |
| Model B | Original Dataset + Synthetic V1 |
| Model C | Original Dataset + Synthetic V2 |

ผลการประเมินบน Validation Dataset:

| Model | Accuracy | Macro F1-score |
|---|---:|---:|
| Model A | 75.79% | 69.65% |
| Model B | 74.14% | 66.60% |
| Model C | 73.59% | 67.25% |

Model A ได้รับเลือกเป็น Final Model เนื่องจากมี Accuracy และ Macro F1-score สูงที่สุดบน Validation Dataset ในการทดลองครั้งนี้

---

## 7. ผลการประเมินประสิทธิภาพโมเดล

### 7.1 Official Test Dataset

ประเมิน Final Model ด้วยชุดข้อมูลทดสอบ SemEval-2014 Restaurant Reviews โดยใช้ Aspect Target ที่มีการกำกับไว้ในชุดข้อมูล

| Evaluation Metric | Result |
|---|---:|
| Accuracy | 82.23% |
| Macro F1-score | 73.49% |
| Weighted F1-score | 81.54% |
| Test Samples | 1,120 |

ผลการประเมินดังกล่าวเป็นการวัดประสิทธิภาพของโมเดลจำแนกความรู้สึกเมื่อทราบ Aspect Target แล้ว ไม่ใช่ผลการประเมินระบบ End-to-End ทั้งหมด

---

## 8. Hybrid NLP Pipeline

เนื่องจากโมเดล Target-aware DistilBERT ต้องได้รับ Aspect Target ก่อนการจำแนกความรู้สึก ระบบจึงพัฒนา Hybrid NLP Pipeline สำหรับตรวจจับและจัดหมวดหมู่ Aspect จากความคิดเห็นของผู้ใช้งานโดยอัตโนมัติ

### เทคนิคที่ใช้

1. Dictionary-based Aspect Extraction
2. Context-aware Categorization
3. Semantic Similarity
4. Implicit Aspect Extraction
5. Target-aware Sentiment Classification

### กระบวนการทำงาน

```mermaid
flowchart TD
    A[Customer Review] --> B[Explicit Aspect Extraction]
    A --> C[Implicit Aspect Extraction]
    B --> D[Aspect Categorization]
    C --> D
    D --> E{Refinement Required?}
    E -->|Yes| F[Context and Semantic Refinement]
    E -->|No| G[Final Aspect]
    F --> G
    G --> H[Target Marking]
    H --> I[DistilBERT Inference]
    I --> J[Sentiment and Confidence]
    J --> K[Structured Results]
```

### ผลการประเมิน Hybrid Pipeline

ทำการประเมินด้วย Synthetic Restaurant Reviews จำนวน 100 ข้อความ

| Metric | Dictionary | Context-aware | Hybrid |
|---|---:|---:|---:|
| Aspect Extraction F1 | 89.09% | 89.09% | 95.80% |
| Subcategory Accuracy | 58.16% | 85.71% | 92.98% |
| End-to-End F1 | 50.00% | 72.73% | 81.51% |

Hybrid Pipeline มี End-to-End F1-score สูงกว่า Dictionary-based Pipeline อยู่ 31.51 percentage points

ผลการทดลองแสดงให้เห็นว่า Hybrid Pipeline สามารถเพิ่มประสิทธิภาพการตรวจจับและจัดหมวดหมู่ Aspect บนชุดข้อมูลที่ใช้ประเมินได้

อย่างไรก็ตาม ชุดข้อมูลดังกล่าวเป็น Synthetic Dataset จึงยังไม่สามารถใช้ยืนยันประสิทธิภาพบนความคิดเห็นของลูกค้าในสถานการณ์จริงทั้งหมดได้

---

## 9. หมวดหมู่การวิเคราะห์

ระบบมี Default Aspect Dictionary ประกอบด้วย 5 Categories, 26 Subcategories และ 125 Keywords

| Category | รายละเอียด |
|---|---|
| Food | อาหาร รสชาติ คุณภาพ และรายการอาหาร |
| Service | การบริการ พนักงาน และระยะเวลารอ |
| Price | ราคา ความคุ้มค่า และโปรโมชั่น |
| Ambience | บรรยากาศ ความสะอาด และความสะดวกสบาย |
| Facilities | ที่จอดรถ ห้องน้ำ อินเทอร์เน็ต และสิ่งอำนวยความสะดวก |

ผู้ใช้งานสามารถเพิ่ม Category, Subcategory และ Keyword ของตนเองผ่านหน้า Categories ได้โดยไม่ต้องแก้ไข Source Code หรือฝึกโมเดลใหม่

---

## 10. ส่วนประกอบของ Web Application

### Overview

แสดงภาพรวมของผลการวิเคราะห์ความคิดเห็นทั้งหมด เช่น

- จำนวนความคิดเห็น
- จำนวน Aspect ที่ตรวจพบ
- Sentiment Distribution
- Aspect Detection Coverage
- Average Confidence
- Category Performance
- Top Complaints
- Recent Analysis

### Single Analysis

วิเคราะห์ความคิดเห็นทีละข้อความ พร้อมแสดง Aspect ที่ตรวจพบ หมวดหมู่ ความรู้สึก และ Confidence Score

### Bulk Analysis

รองรับการอัปโหลดไฟล์ CSV, XLSX และ TXT เพื่อวิเคราะห์ความคิดเห็นหลายข้อความพร้อมกัน

### Review Explorer

แสดงประวัติการวิเคราะห์ พร้อมระบบค้นหา กรองข้อมูล และตรวจสอบรายละเอียดของแต่ละความคิดเห็น

### Business Insights

นำผลการวิเคราะห์มาสร้างข้อมูลเชิงธุรกิจ ได้แก่

- Business Strengths
- Improvement Opportunities
- Priority Ranking
- Recommendations
- Supporting Review Evidence

### Categories

จัดการ Custom Aspect Dictionary โดยสามารถเพิ่ม แก้ไข และลบ Category, Subcategory และ Keyword ได้

### About Model

แสดงรายละเอียดของโมเดล AI สถาปัตยกรรม กระบวนการพัฒนา และผลการประเมินประสิทธิภาพ

---

## 11. การส่งออกรายงาน

ระบบรองรับการส่งออกผลการวิเคราะห์เป็นไฟล์ Excel ซึ่งประกอบด้วย 7 Worksheets ได้แก่

1. Overview
2. Raw Reviews
3. Aspect Analysis
4. Category Summary
5. Top Complaints
6. Business Insights
7. Unmatched Reviews

ผู้ใช้งานสามารถนำรายงานไปวิเคราะห์เพิ่มเติมหรือใช้ประกอบการวางแผนปรับปรุงธุรกิจได้

---

## 12. วิธีติดตั้งและใช้งานระบบ

ระบบรองรับการติดตั้งบนเครื่อง Local ผ่าน Docker Compose โดยไม่จำเป็นต้องติดตั้ง Python หรือ Node.js แยกต่างหาก

### 12.1 สิ่งที่ต้องเตรียม

- Git
- Docker Desktop หรือ Docker Engine พร้อม Docker Compose
- อินเทอร์เน็ตสำหรับการติดตั้งครั้งแรก
- RAM แนะนำ 8 GB ขึ้นไป
- พื้นที่จัดเก็บข้อมูลว่างอย่างน้อย 10 GB สำหรับ Docker Images และ Dependencies

ดาวน์โหลดโปรแกรมที่จำเป็น:

- Git: https://git-scm.com/downloads
- Docker Desktop: https://www.docker.com/products/docker-desktop/

สำหรับ Windows ให้ตรวจสอบว่า Docker Desktop สามารถใช้งาน Linux Containers ได้

### 12.2 Clone Repository

เปิด Command Prompt หรือ Terminal แล้วรันคำสั่ง:

```bash
git clone https://github.com/FolkNatchanon/reviewinsightAI.git
cd reviewinsightAI
```

### 12.3 ดาวน์โหลด AI Model

เนื่องจากไฟล์ Model Weights มีขนาดใหญ่ จึงไม่ได้จัดเก็บไว้ใน GitHub Repository

สามารถดาวน์โหลด Final Model ได้จากลิงก์ด้านล่าง:

**[ดาวน์โหลด ReviewInsight AI Model]([YOUR_GOOGLE_DRIVE_LINK](https://drive.google.com/drive/folders/1Wq908oWJewyLARCyCTHhcb5Pz53Ki562?usp=sharing))**

ชื่อไฟล์:

```text
ReviewInsight-AI-Model.zip
```

หลังจากดาวน์โหลดแล้ว ให้แตกไฟล์ ZIP ลงในโฟลเดอร์ `backend/`

ตัวอย่างโครงสร้างที่ถูกต้อง:

```text
reviewinsightAI/
├── backend/
│   ├── model/
│   │   ├── config.json
│   │   ├── model.safetensors
│   │   ├── tokenizer.json
│   │   └── tokenizer_config.json
│   ├── core/
│   ├── data/
│   ├── routers/
│   ├── schemas/
│   ├── main.py
│   └── Dockerfile
├── frontend/
├── compose.yaml
└── README.md
```

ไฟล์โมเดลทั้งหมดมีขนาดประมาณ 269 MB ก่อนการบีบอัด

การติดตั้งแบบ Local ไม่จำเป็นต้องใช้ Hugging Face Access Token

### 12.4 เปิด Docker Desktop

เปิดโปรแกรม Docker Desktop และรอจน Docker Engine พร้อมใช้งาน

สามารถตรวจสอบด้วยคำสั่ง:

```bash
docker --version
docker compose version
```

### 12.5 Build และ Run ระบบ

เปิด Terminal ที่ Root ของโปรเจกต์ ซึ่งเป็นตำแหน่งเดียวกับไฟล์ `compose.yaml`

จากนั้นรันคำสั่ง:

```bash
docker compose up --build -d
```

Docker Compose จะดำเนินการดังนี้โดยอัตโนมัติ:

1. ดาวน์โหลด Base Images
2. ติดตั้ง Backend Dependencies
3. ติดตั้ง Frontend Dependencies
4. Build Next.js Application
5. สร้าง Docker Containers
6. โหลด DistilBERT Model
7. ดาวน์โหลด MiniLM Semantic Model
8. ตรวจสอบ Backend Health
9. เปิด Frontend Application

การติดตั้งครั้งแรกอาจใช้เวลาหลายนาที ขึ้นอยู่กับความเร็วอินเทอร์เน็ตและประสิทธิภาพของเครื่อง

### 12.6 ตรวจสอบสถานะระบบ

```bash
docker compose ps
```

Backend ควรแสดงสถานะ `healthy` และ Frontend ควรแสดงสถานะกำลังทำงาน

สามารถตรวจสอบ Backend Logs ได้ด้วยคำสั่ง:

```bash
docker compose logs backend
```

เมื่อระบบพร้อมใช้งาน Backend จะแสดงข้อความ:

```text
All AI Models Ready
Application startup complete.
```

### 12.7 เข้าใช้งานระบบ

| Service | URL |
|---|---|
| Web Application | http://localhost:3000 |
| Backend API | http://127.0.0.1:7860 |
| Swagger API Documentation | http://127.0.0.1:7860/docs |
| Health Check | http://127.0.0.1:7860/health |
| Model Information | http://127.0.0.1:7860/api/model/info |

---

## 13. ตัวอย่างการใช้งาน

1. เปิด Web Application ที่ http://localhost:3000
2. เลือกเมนู Single Analysis
3. กรอกข้อความตัวอย่างด้านล่าง

```text
The pizza was delicious, but the waiter was rude.
```

4. กดปุ่ม Analyze
5. ตรวจสอบผลการวิเคราะห์ Aspect และ Sentiment
6. เปิดหน้า Overview เพื่อดูสถิติภาพรวม
7. เปิดหน้า Review Explorer เพื่อตรวจสอบประวัติการวิเคราะห์

### ผลลัพธ์ที่คาดหวัง

| Aspect | Category | Subcategory | Sentiment |
|---|---|---|---|
| pizza | Food | Taste | Positive |
| waiter | Service | Staff Attitude | Negative |

---

## 14. คำสั่ง Docker ที่เกี่ยวข้อง

### เปิดระบบ

```bash
docker compose up -d
```

### Build ระบบใหม่หลังแก้ไข Source Code

```bash
docker compose up --build -d
```

### ตรวจสอบสถานะ Containers

```bash
docker compose ps
```

### ดู Logs ทั้งระบบ

```bash
docker compose logs -f
```

### ดูเฉพาะ Backend Logs

```bash
docker compose logs -f backend
```

### ดูเฉพาะ Frontend Logs

```bash
docker compose logs -f frontend
```

### Restart ระบบ

```bash
docker compose restart
```

### ปิดระบบ

```bash
docker compose down
```

การปิดระบบด้วย `docker compose down` จะไม่ลบประวัติการวิเคราะห์ที่จัดเก็บอยู่ใน Browser และจะไม่ลบ Named Volume สำหรับ Hugging Face Cache โดยอัตโนมัติ

---

## 15. API Endpoints

| Method | Endpoint | รายละเอียด |
|---|---|---|
| GET | / | ข้อมูล Backend API |
| GET | /health | ตรวจสอบสถานะ Backend |
| GET | /api/model/info | ข้อมูลโมเดล AI |
| GET | /api/categories/default | Default Aspect Dictionary |
| POST | /api/predict | วิเคราะห์ความรู้สึกของ Aspect Target |
| POST | /api/analyze | วิเคราะห์ความคิดเห็นหนึ่งข้อความ |
| POST | /api/analyze/bulk | วิเคราะห์ความคิดเห็นหลายข้อความ |
| POST | /api/categories/validate | ตรวจสอบ Custom Dictionary |
| POST | /api/categories/preview | แสดงตัวอย่าง Dictionary หลังรวมข้อมูล |

สามารถทดลองเรียกใช้งาน API ผ่าน Swagger UI ได้ที่:

http://127.0.0.1:7860/docs

---

## 16. โครงสร้างโปรเจกต์

```text
reviewinsightAI/
├── backend/
│   ├── core/
│   ├── data/
│   ├── evaluation/
│   ├── model/
│   ├── routers/
│   ├── schemas/
│   ├── tests/
│   ├── main.py
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .dockerignore
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   ├── package-lock.json
│   ├── next.config.ts
│   ├── Dockerfile
│   └── .dockerignore
│
├── compose.yaml
├── .gitignore
└── README.md
```

หมายเหตุ: โฟลเดอร์ `backend/model/` จะต้องนำไฟล์โมเดลที่ดาวน์โหลดแยกต่างหากมาใส่ก่อนเริ่มใช้งานระบบ

---

## 17. การทดสอบระบบ

โครงการมีการพัฒนา Automated Tests สำหรับตรวจสอบความถูกต้องของ Business Logic, Data Validation, Dictionary Management, Analytics และ Report Generation

### ผลการทดสอบ

| Component | Passed Tests |
|---|---:|
| Backend | 70 |
| Frontend | 331 |
| Total | 401 |

### Backend Test Coverage

| Metric | Coverage |
|---|---:|
| Statements | 100% |
| Branches | 100% |

ผล Coverage ของ Backend ครอบคลุมเฉพาะโมดูล Dictionary Validation และ Dictionary Management ที่กำหนดในการทดสอบ

### Frontend Test Coverage

| Metric | Coverage |
|---|---:|
| Statements | 94.25% |
| Branches | 83.67% |
| Functions | 97.25% |
| Lines | 94.24% |

ผล Coverage ของ Frontend ครอบคลุมโมดูล Analytics, Business Insights, Category Management และ Report Generation ที่กำหนดในการทดสอบ ไม่ใช่ Coverage ของ Source Code ทั้งหมด

---

## 18. การจัดเก็บข้อมูลและความเป็นส่วนตัว

ระบบใช้ IndexedDB สำหรับจัดเก็บประวัติการวิเคราะห์และ Custom Aspect Dictionary ภายใน Browser ของผู้ใช้งาน

- ไม่จำเป็นต้องสร้างบัญชีผู้ใช้งาน
- ไม่มีการจัดเก็บประวัติการวิเคราะห์ในฐานข้อมูลส่วนกลาง
- ข้อมูลของแต่ละ Browser แยกออกจากกัน
- ข้อมูลจะยังคงอยู่เมื่อ Refresh หน้าเว็บไซต์
- การล้าง Site Data ของ Browser อาจทำให้ข้อมูลสูญหาย
- ความคิดเห็นจะถูกส่งไปยัง Local Backend เพื่อประมวลผล
- การประมวลผลความคิดเห็นด้วยโมเดล AI เกิดขึ้นภายในเครื่องที่ติดตั้งระบบ

---

## 19. การแก้ไขปัญหาเบื้องต้น

### Docker Compose Configuration Not Found

หากพบข้อความ:

```text
no configuration file provided: not found
```

ให้ตรวจสอบว่ากำลังรันคำสั่งจาก Root ของโปรเจกต์ ซึ่งมีไฟล์ `compose.yaml` อยู่

### Model Files Not Found

ตรวจสอบว่าไฟล์โมเดลทั้ง 4 ไฟล์อยู่ในตำแหน่ง:

```text
backend/model/
```

และไม่มีการแตกไฟล์ซ้อนกันเป็น `backend/model/model/`

### Port Already in Use

ตรวจสอบว่ามีโปรแกรมหรือ Docker Container อื่นกำลังใช้งาน Port 3000 หรือ 7860 อยู่หรือไม่

```bash
docker ps
```

ให้หยุดเฉพาะโปรแกรมหรือ Container ที่ใช้ Port ซ้ำกับระบบ

### Backend Connection Error

ตรวจสอบสถานะ Backend:

```bash
docker compose ps
docker compose logs backend
```

หาก Backend ยังอยู่ระหว่างโหลดโมเดล ให้รอจนระบบพร้อมใช้งาน

### การติดตั้งครั้งแรกใช้เวลานาน

การ Build ครั้งแรกจำเป็นต้องดาวน์โหลด Docker Images, Dependencies และ MiniLM Semantic Model

การเปิดระบบครั้งถัดไปสามารถนำ Docker Images และ Model Cache เดิมกลับมาใช้งานได้

### Docker Engine ไม่ทำงาน

ตรวจสอบว่า Docker Desktop เปิดอยู่ และ Docker Engine พร้อมใช้งานก่อนรันคำสั่ง Docker Compose

---

## 20. ข้อจำกัดของระบบ

- ระบบถูกออกแบบมาสำหรับความคิดเห็นเกี่ยวกับร้านอาหารภาษาอังกฤษเป็นหลัก
- ยังไม่ได้ประเมินประสิทธิภาพอย่างเป็นทางการกับภาษาไทยหรือภาษาอื่น
- โมเดลอาจจำแนกความคิดเห็นที่มีความกำกวม การประชดประชัน หรือบริบทซับซ้อนผิดพลาด
- การตรวจจับ Implicit Aspect อาจไม่ครอบคลุมความคิดเห็นทุกรูปแบบ
- Confidence Score ไม่ใช่ค่าความน่าจะเป็นของความถูกต้องที่ผ่านการ Calibration แล้ว
- การเพิ่ม Custom Category ไม่ได้ทำให้โมเดล Sentiment Classification ถูกฝึกเพิ่มเติม
- การประเมิน Hybrid Pipeline ใช้ Synthetic Dataset
- ระบบยังไม่มี User Authentication และ Centralized Database
- การติดตั้งครั้งแรกจำเป็นต้องใช้อินเทอร์เน็ต
- ปัจจุบันระบบใช้ Local Deployment ผ่าน Docker Compose โดยยังไม่ได้เปิดให้ใช้งานผ่าน Cloud Hosting

---

## 21. แนวทางการพัฒนาในอนาคต

- รองรับการวิเคราะห์ความคิดเห็นหลายภาษา
- รองรับความคิดเห็นจากธุรกิจประเภทอื่น
- เพิ่มประสิทธิภาพการตรวจจับ Implicit Aspect
- ประเมินระบบด้วยความคิดเห็นจากลูกค้าในสถานการณ์จริง
- ปรับปรุงประสิทธิภาพการวิเคราะห์ความคิดเห็นจำนวนมาก
- พัฒนาระบบ User Authentication
- เพิ่มฐานข้อมูลส่วนกลาง
- พัฒนาระบบจัดการข้อมูลสำหรับหลายองค์กร
- เพิ่มความสามารถด้าน Business Intelligence
- รองรับ Cloud Deployment

---

## 22. แหล่งข้อมูลและเครื่องมืออ้างอิง

- SemEval-2014 Task 4: Aspect-Based Sentiment Analysis
- DistilBERT
- Hugging Face Transformers
- Sentence Transformers
- PyTorch
- FastAPI
- Next.js
- Docker

### Dataset Reference

Pontiki et al. (2014). SemEval-2014 Task 4: Aspect Based Sentiment Analysis.

https://aclanthology.org/S14-2004/

### Semantic Model

sentence-transformers/all-MiniLM-L6-v2

https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2

---

## 23. ข้อมูลผู้พัฒนา

**Natchanon Srijudanu**

สาขาวิชาวิทยาการคอมพิวเตอร์  
คณะเทคโนโลยีสารสนเทศและนวัตกรรม  
มหาวิทยาลัยกรุงเทพ

GitHub: https://github.com/FolkNatchanon

### ข้อมูลโครงการ

- ชื่อโครงการ: ReviewInsight AI
- รายวิชา: CS461
- ประเภทโครงการ: Academic Project
- ปีที่พัฒนา: 2026

โครงการนี้จัดทำขึ้นเพื่อประยุกต์ใช้ความรู้ด้าน Deep Learning, Natural Language Processing, Software Development และ Business Analytics ในการพัฒนาระบบวิเคราะห์ความคิดเห็นของลูกค้าแบบครบวงจร
