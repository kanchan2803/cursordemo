import express from 'express';
import { GoogleGenerativeAI } from '@google/generative-ai';
import Form from '../models/Form';
import Submission from '../models/Submission';
import auth from '../middleware/auth';
import upload from '../config/cloudinary';

const router = express.Router();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

router.get('/', auth, async (req, res) => {
  try {
    const forms = await Form.find({ userId: req.user.id });
    res.json(forms);
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong' });
  }
});

router.post('/generate', auth, async (req, res) => {
  try {
    const { prompt, title, description } = req.body;
    const userId = req.user.id;

    if (!prompt || !title) {
      return res.status(400).json({ message: 'Please provide a prompt and title' });
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    const fullPrompt = `Based on the following description, generate a JSON schema for a form. The description is: "${prompt}". The JSON schema should be a valid JSON object with properties for each form field. Each property should have a "type", "label", and optional "options" for dropdowns or radio buttons.`;

    const result = await model.generateContent(fullPrompt);
    const response = await result.response;
    const text = await response.text();

    const newForm = new Form({
      userId,
      title,
      description,
      jsonSchema: text,
    });

    const savedForm = await newForm.save();

    res.status(201).json(savedForm);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Something went wrong' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const form = await Form.findById(req.params.id);
    if (!form) {
      return res.status(404).json({ message: 'Form not found' });
    }
    res.json(form);
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong' });
  }
});

router.post('/:id/submit', upload.any(), async (req, res) => {
  try {
    const formId = req.params.id;
    const submissionData = req.body;
    const files = req.files as Express.Multer.File[];

    if (files) {
      files.forEach((file) => {
        submissionData[file.fieldname] = file.path;
      });
    }

    const newSubmission = new Submission({
      formId,
      data: submissionData,
    });

    const savedSubmission = await newSubmission.save();

    res.status(201).json(savedSubmission);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Something went wrong' });
  }
});

router.get('/:id/submissions', auth, async (req, res) => {
  try {
    const form = await Form.findById(req.params.id);
    if (!form) {
      return res.status(404).json({ message: 'Form not found' });
    }
    if (form.userId.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }
    const submissions = await Submission.find({ formId: req.params.id });
    res.json(submissions);
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong' });
  }
});

export default router;
